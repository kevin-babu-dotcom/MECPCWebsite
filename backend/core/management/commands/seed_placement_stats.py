import csv
import glob
import os
import re

from django.core.management.base import BaseCommand, CommandError
from core.models import Company, PlacementStatistics, InternshipStatistics

BRANCH_COLUMNS = ["CSE", "ECE", "EEE", "EBE", "ME"]
CLIENT_ID = "1idb7pAWITR-MVG6I_t"
NAME_COLUMN_CANDIDATES = ["company name", "company"]
SUMMARY_ROW_NAMES = {"total", "total offers", "grand total", "totals"}
YEAR_IN_FILENAME = re.compile(r"(19|20)\d{2}")


def clean_company_name(name):
    """Strip '(Off - Campus)' / '(Off-Campus)' / 'Off-Campus' suffixes,
    same rule used in seed_placement_stats_2026."""
    cleaned = re.sub(r"\s*\(\s*Off\s*-\s*Campus\s*\)\s*", "", name, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*\(\s*Off-Campus\s*\)\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*Off-Campus\s*", "", cleaned, flags=re.IGNORECASE)
    return cleaned.strip()


def guess_year_from_filename(path):
    match = YEAR_IN_FILENAME.search(os.path.basename(path))
    return int(match.group(0)) if match else None


class Command(BaseCommand):
    help = (
        "Seed PlacementStatistics or InternshipStatistics from CSV file(s). "
        "Each CSV must have a 'Company Name' (or 'Company') column plus any of "
        "CSE, ECE, EEE, EBE, ME columns. Year is auto-detected from the filename "
        "(e.g. 'Placement Statistics - 2024.csv' -> 2024) unless --year is given."
    )

    def add_arguments(self, parser):
        parser.add_argument("--file", help="Path to a single CSV file")
        parser.add_argument(
            "--dir",
            help="Path to a directory of CSVs to process in one go (e.g. all 22 years at once)",
        )
        parser.add_argument(
            "--year",
            type=int,
            help="Year override. Only valid with --file. With --dir, year is always "
            "auto-detected per file since each file covers a different year.",
        )
        parser.add_argument(
            "--type",
            choices=["placement", "internship"],
            default="placement",
            help="Which stats table to seed (default: placement)",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Parse and print what would happen without writing to the database",
        )

    def handle(self, *args, **options):
        if not options["file"] and not options["dir"]:
            raise CommandError("Provide either --file or --dir")
        if options["file"] and options["dir"]:
            raise CommandError("Use --file or --dir, not both")

        if options["dir"]:
            if options["year"]:
                raise CommandError("--year isn't allowed with --dir; year is auto-detected per file")
            paths = sorted(glob.glob(os.path.join(options["dir"], "*.csv")))
            if not paths:
                raise CommandError(f"No .csv files found in {options['dir']}")
        else:
            paths = [options["file"]]

        for path in paths:
            year = options["year"] or guess_year_from_filename(path)
            if not year:
                self.stdout.write(self.style.ERROR(
                    f"Skipping {path}: couldn't detect a year from the filename, "
                    f"and no --year was given"
                ))
                continue
            self.stdout.write(self.style.MIGRATE_HEADING(f"\n=== {os.path.basename(path)} -> year {year} ==="))
            self._process_file(path, year, options["type"], options["dry_run"])

    def _process_file(self, file_path, year, stat_type, dry_run):
        Model = PlacementStatistics if stat_type == "placement" else InternshipStatistics

        try:
            with open(file_path, newline="", encoding="utf-8-sig") as f:
                reader = csv.DictReader(f)
                rows = list(reader)
        except FileNotFoundError:
            raise CommandError(f"File not found: {file_path}")

        if not rows:
            raise CommandError("CSV appears to be empty")

        name_col = next(
            (c for c in rows[0].keys() if c.strip().lower() in NAME_COLUMN_CANDIDATES), None
        )
        if not name_col:
            raise CommandError(
                f"Couldn't find a 'Company Name' or 'Company' column. Found columns: {list(rows[0].keys())}"
            )

        # Aggregate by cleaned company name (handles duplicates / off-campus variants)
        aggregated = {}
        skipped = 0
        ambiguous = []
        for row in rows:
            raw_name = (row.get(name_col) or "").strip()
            if not raw_name or raw_name.lower() in SUMMARY_ROW_NAMES:
                skipped += 1
                continue

            clean_name = clean_company_name(raw_name)
            if clean_name not in aggregated:
                aggregated[clean_name] = {"cse": 0, "ece": 0, "eee": 0, "ebe": 0, "me": 0}

            row_had_unusable_value = False
            for branch in BRANCH_COLUMNS:
                raw_val = (row.get(branch) or "0").strip()
                try:
                    val = int(float(raw_val)) if raw_val else 0
                except ValueError:
                    val = 0
                    if raw_val and raw_val != "0":
                        row_had_unusable_value = True
                aggregated[clean_name][branch.lower()] += val

            if row_had_unusable_value:
                ambiguous.append(raw_name)

        if skipped:
            self.stdout.write(self.style.WARNING(f"Skipped {skipped} row(s) with no company name"))

        if ambiguous:
            self.stdout.write(self.style.WARNING(
                f"\nWARNING: {len(ambiguous)} row(s) had non-numeric branch values (e.g. '-') "
                f"that were treated as 0 -- their true branch breakdown is unknown and may need "
                f"manual correction in the admin afterward:\n  " + "\n  ".join(ambiguous)
            ))

        companies_created = 0
        stats_created = 0
        stats_updated = 0

        for company_name, hires in aggregated.items():
            company_obj = Company.objects.filter(name__iexact=company_name).first()

            if not company_obj:
                disciplines = {
                    "CSE": hires["cse"],
                    "ECE": hires["ece"],
                    "EEE": hires["eee"],
                    "EBE": hires["ebe"],
                    "ME": hires["me"],
                }
                core_discipline = max(disciplines, key=disciplines.get)
                if disciplines[core_discipline] == 0:
                    core_discipline = "CSE"

                domain_base = re.sub(r"[^a-zA-Z0-9]", "", company_name).lower() or "company"
                domain = f"{domain_base}.com"

                if dry_run:
                    self.stdout.write(f"[dry-run] Would create company: {company_name} (Core: {core_discipline})")
                else:
                    company_obj = Company.objects.create(
                        name=company_name,
                        website=f"https://{domain}",
                        logo_url=f"https://cdn.brandfetch.io/domain/{domain}?c={CLIENT_ID}",
                        logo_source="AUTO",
                        core=core_discipline,
                    )
                    self.stdout.write(self.style.SUCCESS(f"Created company: {company_name} (Core: {core_discipline})"))
                companies_created += 1

            if dry_run:
                self.stdout.write(f"[dry-run] Would upsert {stat_type} stats for {company_name} ({year}): {hires}")
                continue

            stat, created = Model.objects.update_or_create(
                company=company_obj,
                year=year,
                defaults=hires,
            )
            if created:
                stats_created += 1
            else:
                stats_updated += 1

        if dry_run:
            self.stdout.write(self.style.WARNING(
                f"\n[dry-run] {len(aggregated)} companies parsed, {companies_created} would be newly created."
            ))
            return

        self.stdout.write(
            self.style.SUCCESS(
                f"\nSuccessfully seeded {stat_type} statistics for {year}!\n"
                f"- Companies created: {companies_created}\n"
                f"- Stats created: {stats_created}\n"
                f"- Stats updated: {stats_updated}"
            )
        )
