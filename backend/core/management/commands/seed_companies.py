from django.core.management.base import BaseCommand
from core.models import Company

class Command(BaseCommand):
    help = "Seeds the database with major recruiters categorized by their core discipline"

    def handle(self, *args, **options):
        # List of companies to seed
        companies_data = [
            # CSE (Computer Science & IT)
            {"name": "Google", "domain": "google.com", "core": "CSE"},
            {"name": "Amazon", "domain": "amazon.com", "core": "CSE"},
            {"name": "Microsoft", "domain": "microsoft.com", "core": "CSE"},
            {"name": "Oracle", "domain": "oracle.com", "core": "CSE"},
            {"name": "IBM", "domain": "ibm.com", "core": "CSE"},
            {"name": "Intuit", "domain": "intuit.com", "core": "CSE"},
            {"name": "Amadeus", "domain": "amadeus.com", "core": "CSE"},
            {"name": "Infosys", "domain": "infosys.com", "core": "CSE"},
            {"name": "Wipro", "domain": "wipro.com", "core": "CSE"},
            {"name": "Cognizant", "domain": "cognizant.com", "core": "CSE"},
            {"name": "TCS", "domain": "tcs.com", "core": "CSE"},
            {"name": "Zoho", "domain": "zoho.com", "core": "CSE"},
            {"name": "Capgemini", "domain": "capgemini.com", "core": "CSE"},
            
            # ECE (Electronics & Communication)
            {"name": "NVIDIA", "domain": "nvidia.com", "core": "ECE"},
            {"name": "Intel", "domain": "intel.com", "core": "ECE"},
            {"name": "Synopsys", "domain": "synopsys.com", "core": "ECE"},
            {"name": "Broadcom", "domain": "broadcom.com", "core": "ECE"},
            {"name": "Ericsson", "domain": "ericsson.com", "core": "ECE"},
            {"name": "Nokia", "domain": "nokia.com", "core": "ECE"},
            {"name": "Tismo", "domain": "tismo.com", "core": "ECE"},
            {"name": "Cadence Design Systems", "domain": "cadence.com", "core": "ECE"},

            # EEE (Electrical & Electronics)
            {"name": "GE", "domain": "ge.com", "core": "EEE"},
            {"name": "Siemens", "domain": "siemens.com", "core": "EEE"},
            {"name": "Schneider Electric", "domain": "se.com", "core": "EEE"},
            {"name": "Larsen & Toubro", "domain": "larsentoubro.com", "core": "EEE"},
            {"name": "ABB", "domain": "abb.com", "core": "EEE"},
            {"name": "TATA Power", "domain": "tatapower.com", "core": "EEE"},

            # EBE (Biomedical Engineering)
            {"name": "GE Healthcare", "domain": "gehealthcare.com", "core": "EBE"},
            {"name": "Siemens Healthineers", "domain": "siemens-healthineers.com", "core": "EBE"},
            {"name": "Philips", "domain": "philips.com", "core": "EBE"},
            {"name": "Abbott", "domain": "abbott.com", "core": "EBE"},
            {"name": "Medtronic", "domain": "medtronic.com", "core": "EBE"},

            # ME (Mechanical Engineering)
            {"name": "Bosch", "domain": "bosch.com", "core": "ME"},
            {"name": "Royal Enfield", "domain": "royalenfield.com", "core": "ME"},
            {"name": "MRF", "domain": "mrftyres.com", "core": "ME"},
            {"name": "Saint Gobain", "domain": "saint-gobain.com", "core": "ME"},
            {"name": "Ather Energy", "domain": "atherenergy.com", "core": "ME"},
        ]

        client_id = "1idb7pAWITR-MVG6I_t"
        created_count = 0
        updated_count = 0

        for data in companies_data:
            logo_url = f"https://cdn.brandfetch.io/domain/{data['domain']}?c={client_id}"
            website = f"https://{data['domain']}"
            
            company, created = Company.objects.update_or_create(
                name=data["name"],
                defaults={
                    "website": website,
                    "logo_url": logo_url,
                    "logo_source": "AUTO",
                    "core": data["core"],
                }
            )

            if created:
                created_count += 1
            else:
                updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully seeded companies database: {created_count} created, {updated_count} updated."
            )
        )
