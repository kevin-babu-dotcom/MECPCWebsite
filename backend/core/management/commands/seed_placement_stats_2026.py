import re
from django.core.management.base import BaseCommand
from core.models import Company, PlacementStatistics

class Command(BaseCommand):
    help = "Seeds the database with placement statistics per branch for each company in 2026"

    def handle(self, *args, **options):
        # The list of raw placement statistics for 2026
        raw_stats_data = [
            {'company': 'Aays', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Abilytics', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'alphaEdge', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Anora Labs', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'Armada', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Art Of Consulting', 'cse': 1, 'ece': 1, 'eee': 0, 'ebe': 1, 'me': 0},
            {'company': 'Beats Medical Systems', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 2, 'me': 0},
            {'company': 'Bompix Mori IT solution (Off - Campus)', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'CareStack ( Off - Campus )', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Cavotec', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Cloudium', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Deloitte', 'cse': 16, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Digital Core Technologies', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Elxir India', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'enProducts', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 1, 'me': 0},
            {'company': 'Envestnet', 'cse': 2, 'ece': 2, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Experion Technolgies', 'cse': 4, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'FactSet', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Foodhub', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Fortytwosquare Solutions', 'cse': 0, 'ece': 2, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Gadgeon Systems', 'cse': 6, 'ece': 4, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Gemba Concepts', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'H&R Block India', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'HCL Technologies', 'cse': 0, 'ece': 22, 'eee': 2, 'ebe': 0, 'me': 1},
            {'company': 'Healthware', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 6, 'me': 0},
            {'company': 'IBM', 'cse': 10, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'IBM Consulting', 'cse': 4, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Ignitarium Technology Solutions', 'cse': 2, 'ece': 2, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Infosys', 'cse': 14, 'ece': 4, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Infraspec', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Innovin Labs', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Insight', 'cse': 4, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Kalkitech', 'cse': 3, 'ece': 1, 'eee': 1, 'ebe': 0, 'me': 0},
            {'company': 'Kantar', 'cse': 3, 'ece': 3, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'KeyValue Software Systems', 'cse': 4, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'KnowBe4', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'KSB MIL Controls', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'Larsen & Toubro', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Leeway Biomedical.', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 2, 'me': 0},
            {'company': 'Lifesight Technologies', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Litmus7 Systems Consulting', 'cse': 19, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'LTIMindtree', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'MathCo', 'cse': 1, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Mitsogo', 'cse': 4, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Mozilor Technologies', 'cse': 2, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Mu Sigma', 'cse': 0, 'ece': 0, 'eee': 1, 'ebe': 0, 'me': 0},
            {'company': 'Nalashaa Solutions', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'NOV', 'cse': 2, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'OneTwenty (Off - Campus)', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Oracle', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Orion Innovations', 'cse': 9, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'People10 Technologies', 'cse': 11, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Prevalent AI', 'cse': 1, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Reizend', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Rently', 'cse': 5, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Revature(Off - Campus)', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Saint Gobain', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'Schneider Electric', 'cse': 0, 'ece': 0, 'eee': 3, 'ebe': 0, 'me': 1},
            {'company': 'Seven Islands Shipping', 'cse': 0, 'ece': 0, 'eee': 5, 'ebe': 0, 'me': 8},
            {'company': 'Skellam AI', 'cse': 4, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'SmartHMS', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'SOTI', 'cse': 6, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'South Indian Bank', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Storeys Real Estate', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'SurveySparrow', 'cse': 1, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'TCS', 'cse': 6, 'ece': 4, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Techvantage AI', 'cse': 0, 'ece': 0, 'eee': 0, 'ebe': 1, 'me': 0},
            {'company': 'UST', 'cse': 6, 'ece': 2, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'UVJ Technologies', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Vayavya Labs', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Verteil', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'VVDN', 'cse': 0, 'ece': 1, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'wizr.ai', 'cse': 1, 'ece': 4, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Xalten Systems', 'cse': 1, 'ece': 2, 'eee': 0, 'ebe': 0, 'me': 1},
            {'company': 'Xalten Systems (Off-Campus)', 'cse': 0, 'ece': 3, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Zero Pixels', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0},
            {'company': 'Zimble Systems', 'cse': 3, 'ece': 0, 'eee': 0, 'ebe': 0, 'me': 0}
        ]

        client_id = "1idb7pAWITR-MVG6I_t"

        def clean_company_name(name):
            # Strip suffixes like (Off - Campus) or (Off-Campus)
            cleaned = re.sub(r'\s*\(\s*Off\s*-\s*Campus\s*\)\s*', '', name, flags=re.IGNORECASE)
            cleaned = re.sub(r'\s*\(\s*Off-Campus\s*\)\s*', '', cleaned, flags=re.IGNORECASE)
            cleaned = re.sub(r'\s*Off-Campus\s*', '', cleaned, flags=re.IGNORECASE)
            cleaned = cleaned.strip()
            return cleaned

        # Aggregate the statistics data by cleaned company name
        aggregated_data = {}
        for item in raw_stats_data:
            clean_name = clean_company_name(item["company"])
            if clean_name not in aggregated_data:
                aggregated_data[clean_name] = {
                    "cse": 0,
                    "ece": 0,
                    "eee": 0,
                    "ebe": 0,
                    "me": 0,
                }
            aggregated_data[clean_name]["cse"] += item["cse"]
            aggregated_data[clean_name]["ece"] += item["ece"]
            aggregated_data[clean_name]["eee"] += item["eee"]
            aggregated_data[clean_name]["ebe"] += item["ebe"]
            aggregated_data[clean_name]["me"] += item["me"]

        companies_created = 0
        stats_created = 0
        stats_updated = 0

        for company_name, hires in aggregated_data.items():
            # Try to match the company case-insensitively
            company_obj = Company.objects.filter(name__iexact=company_name).first()

            if not company_obj:
                # Determine core discipline based on max hires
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

                # Generate domain
                domain_base = re.sub(r'[^a-zA-Z0-9]', '', company_name).lower()
                if not domain_base:
                    domain_base = "company"
                domain = f"{domain_base}.com"

                company_obj = Company.objects.create(
                    name=company_name,
                    website=f"https://{domain}",
                    logo_url=f"https://cdn.brandfetch.io/domain/{domain}?c={client_id}",
                    logo_source="AUTO",
                    core=core_discipline
                )
                companies_created += 1
                self.stdout.write(self.style.SUCCESS(f"Created company: {company_name} (Core: {core_discipline})"))

            # Create or update placement statistics for 2026
            stat, created = PlacementStatistics.objects.update_or_create(
                company=company_obj,
                year=2026,
                defaults={
                    "cse": hires["cse"],
                    "ece": hires["ece"],
                    "eee": hires["eee"],
                    "ebe": hires["ebe"],
                    "me": hires["me"],
                }
            )

            if created:
                stats_created += 1
            else:
                stats_updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"\nSuccessfully seeded statistics for 2026!\n"
                f"- Companies created: {companies_created}\n"
                f"- Placement statistics created: {stats_created}\n"
                f"- Placement statistics updated: {stats_updated}"
            )
        )
