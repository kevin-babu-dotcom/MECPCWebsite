import re
from django.core.management.base import BaseCommand
from core.models import Company, PlacementStatistics

class Command(BaseCommand):
    help = "Seeds the database with placement statistics per branch for each company in 2025"

    def handle(self, *args, **options):
        # Raw placement statistics for 2025, transcribed from
        # "Placement Statistics - 2025.csv" (columns: CSE, EBE, ECE, EEE, ME)
        raw_stats_data = [
            {'company': 'FORVIA', 'cse': 1, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Abilytics', 'cse': 1, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Actiotech', 'cse': 5, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Amazon', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Anora Labs', 'cse': 1, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Cadence Design Systems', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Cavli Wireless', 'cse': 0, 'ebe': 3, 'ece': 6, 'eee': 2, 'me': 0},
            {'company': 'CertifyMe', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'CodeDesign', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Codewalla', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'CogniCor Technologies', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Cognizant', 'cse': 3, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Digital Core Technologies', 'cse': 0, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Electrifex Technologies', 'cse': 2, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Elegant Marine Services', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 2},
            {'company': 'Esper', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Experion Technologies', 'cse': 5, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'FORVIA', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 1},
            {'company': 'G10X', 'cse': 5, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'GE HealthCare', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 1, 'me': 0},
            {'company': 'H&R Block', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Havells', 'cse': 0, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'HCL Technologies', 'cse': 0, 'ebe': 1, 'ece': 7, 'eee': 0, 'me': 0},
            {'company': 'Healthware', 'cse': 0, 'ebe': 3, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Hitachi Energy', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 6, 'me': 0},
            {'company': 'Hyperface', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'IBM', 'cse': 5, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Ignitarium', 'cse': 1, 'ebe': 0, 'ece': 3, 'eee': 0, 'me': 0},
            {'company': 'Infineon Technologies', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Innovin Labs', 'cse': 2, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Intel', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Intelo.ai', 'cse': 7, 'ebe': 1, 'ece': 0, 'eee': 1, 'me': 0},
            {'company': 'Interland Technology', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Kalkitech', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 1, 'me': 0},
            {'company': 'Kantar', 'cse': 2, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'KeyValue Software Systems', 'cse': 13, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'KPIT', 'cse': 0, 'ebe': 0, 'ece': 3, 'eee': 0, 'me': 0},
            {'company': 'Larsen & Toubro', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Launched', 'cse': 2, 'ebe': 6, 'ece': 15, 'eee': 3, 'me': 3},
            {'company': 'Lektik', 'cse': 2, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Licious', 'cse': 3, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Litmus7', 'cse': 13, 'ebe': 0, 'ece': 5, 'eee': 0, 'me': 0},
            {'company': 'McKesson Compile', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'mispa', 'cse': 0, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Mozilor', 'cse': 1, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Naico', 'cse': 3, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Nalashaa', 'cse': 4, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Navalt', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 2},
            {'company': 'Oracle', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Quest Global', 'cse': 0, 'ebe': 7, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Rappit', 'cse': 2, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'redBus', 'cse': 10, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Ruby Seven Studios', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'SADA', 'cse': 2, 'ebe': 1, 'ece': 0, 'eee': 1, 'me': 0},
            {'company': 'Siemens EDA', 'cse': 0, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Siemens Healthineers', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'SOTI', 'cse': 3, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Talrop', 'cse': 0, 'ebe': 5, 'ece': 0, 'eee': 2, 'me': 0},
            {'company': 'Terawe', 'cse': 0, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Terrific Minds', 'cse': 1, 'ebe': 0, 'ece': 1, 'eee': 1, 'me': 0},
            {'company': 'ThoughtMinds', 'cse': 3, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Thoughtworks', 'cse': 3, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'TNEI Services', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 1, 'me': 0},
            {'company': 'Ubio', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 3},
            {'company': 'UST Global', 'cse': 15, 'ebe': 0, 'ece': 8, 'eee': 0, 'me': 1},
            {'company': 'Vayavya Labs', 'cse': 0, 'ebe': 0, 'ece': 2, 'eee': 0, 'me': 0},
            {'company': 'Vehant Technologies', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Vindhya Telelinks', 'cse': 0, 'ebe': 0, 'ece': 0, 'eee': 14, 'me': 0},
            {'company': 'Visa', 'cse': 3, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Wipro', 'cse': 0, 'ebe': 0, 'ece': 7, 'eee': 0, 'me': 0},
            {'company': 'Wizr.ai', 'cse': 4, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Zoho', 'cse': 2, 'ebe': 0, 'ece': 1, 'eee': 0, 'me': 0},
            {'company': 'Sfo', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
            {'company': 'Synopsys', 'cse': 1, 'ebe': 0, 'ece': 0, 'eee': 0, 'me': 0},
        ]

        client_id = "1idb7pAWITR-MVG6I_t"

        # Aggregate by company name (FORVIA appears twice in the source sheet)
        aggregated_data = {}
        for item in raw_stats_data:
            name = item["company"].strip()
            if name not in aggregated_data:
                aggregated_data[name] = {"cse": 0, "ece": 0, "eee": 0, "ebe": 0, "me": 0}
            aggregated_data[name]["cse"] += item["cse"]
            aggregated_data[name]["ece"] += item["ece"]
            aggregated_data[name]["eee"] += item["eee"]
            aggregated_data[name]["ebe"] += item["ebe"]
            aggregated_data[name]["me"] += item["me"]

        companies_created = 0
        stats_created = 0
        stats_updated = 0

        for company_name, hires in aggregated_data.items():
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

            stat, created = PlacementStatistics.objects.update_or_create(
                company=company_obj,
                year=2025,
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
                f"\nSuccessfully seeded statistics for 2025!\n"
                f"- Companies created: {companies_created}\n"
                f"- Placement statistics created: {stats_created}\n"
                f"- Placement statistics updated: {stats_updated}"
            )
        )
