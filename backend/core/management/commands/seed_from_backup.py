import os
import json
from django.core.management.base import BaseCommand
from django.conf import settings
from django.db import connection
from core.models import Company, PlacementStatistics, PlacementBrochure, MECian, Snapshot, ContactMessage

class Command(BaseCommand):
    help = "Seeds the database using recovered data from clean_data.json"

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Wipes existing records for the seeded models before restoring'
        )

    def handle(self, *args, **options):
        clear_db = options['clear']
        
        json_path = os.path.join(settings.BASE_DIR, 'clean_data.json')
        if not os.path.exists(json_path):
            self.stdout.write(self.style.ERROR(f"File not found: {json_path}"))
            return

        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        if clear_db:
            self.stdout.write(self.style.WARNING("Clearing existing records for seeded models..."))
            # Delete in child-to-parent order to respect ForeignKeys
            PlacementStatistics.objects.all().delete()
            Company.objects.all().delete()
            PlacementBrochure.objects.all().delete()
            MECian.objects.all().delete()
            Snapshot.objects.all().delete()
            ContactMessage.objects.all().delete()
            self.stdout.write(self.style.SUCCESS("Database records cleared."))

        # Map to track model creation statistics
        stats = {
            'core.company': {'created': 0, 'updated': 0},
            'core.placementstatistics': {'created': 0, 'updated': 0},
            'core.placementbrochure': {'created': 0, 'updated': 0},
            'core.mecian': {'created': 0, 'updated': 0},
            'core.snapshot': {'created': 0, 'updated': 0},
            'core.contactmessage': {'created': 0, 'updated': 0},
        }

        # Step 1: Seed Company records
        companies = [item for item in data if item['model'] == 'core.company']
        self.stdout.write(f"Seeding {len(companies)} Companies...")
        for item in companies:
            fields = item['fields']
            pk = item['pk']
            obj, created = Company.objects.update_or_create(
                id=pk,
                defaults={
                    'name': fields['name'],
                    'website': fields.get('website', ''),
                    'logo_url': fields.get('logo_url', ''),
                    'logo_source': fields.get('logo_source', 'AUTO'),
                    'core': fields['core'],
                }
            )
            if created:
                stats['core.company']['created'] += 1
            else:
                stats['core.company']['updated'] += 1

        # Step 2: Seed PlacementStatistics records
        placement_stats = [item for item in data if item['model'] == 'core.placementstatistics']
        self.stdout.write(f"Seeding {len(placement_stats)} Placement Statistics...")
        for item in placement_stats:
            fields = item['fields']
            pk = item['pk']
            
            company_id = fields['company']
            try:
                company_obj = Company.objects.get(id=company_id)
            except Company.DoesNotExist:
                self.stdout.write(self.style.ERROR(f"Company ID {company_id} not found for PlacementStatistics PK {pk}. Skipping."))
                continue

            obj, created = PlacementStatistics.objects.update_or_create(
                id=pk,
                defaults={
                    'year': fields['year'],
                    'company': company_obj,
                    'cse': fields['cse'],
                    'ece': fields['ece'],
                    'eee': fields['eee'],
                    'ebe': fields['ebe'],
                    'me': fields['me'],
                    'stats_json': fields.get('stats_json', {}),
                }
            )
            if created:
                stats['core.placementstatistics']['created'] += 1
            else:
                stats['core.placementstatistics']['updated'] += 1

        # Step 3: Seed PlacementBrochure records
        brochures = [item for item in data if item['model'] == 'core.placementbrochure']
        self.stdout.write(f"Seeding {len(brochures)} Placement Brochures...")
        for item in brochures:
            fields = item['fields']
            pk = item['pk']
            obj, created = PlacementBrochure.objects.update_or_create(
                id=pk,
                defaults={
                    'year': fields['year'],
                    'pdf': fields['pdf'],
                    'thumbnail': fields.get('thumbnail', ''),
                    'thumbnail_source': fields.get('thumbnail_source', 'AUTO'),
                    'is_featured': fields['is_featured'],
                }
            )
            if created:
                stats['core.placementbrochure']['created'] += 1
            else:
                stats['core.placementbrochure']['updated'] += 1

        # Step 4: Seed MECian records
        mecians = [item for item in data if item['model'] == 'core.mecian']
        self.stdout.write(f"Seeding {len(mecians)} MECians...")
        for item in mecians:
            fields = item['fields']
            pk = item['pk']
            obj, created = MECian.objects.update_or_create(
                id=pk,
                defaults={
                    'volume': fields['volume'],
                    'issue': fields['issue'],
                    'month': fields['month'],
                    'year': fields['year'],
                    'pdf': fields.get('pdf', ''),
                    'thumbnail': fields.get('thumbnail', ''),
                    'thumbnail_source': fields.get('thumbnail_source', 'AUTO'),
                    'is_featured': fields['is_featured'],
                }
            )
            if created:
                stats['core.mecian']['created'] += 1
            else:
                stats['core.mecian']['updated'] += 1

        # Step 5: Seed Snapshot records
        snapshots = [item for item in data if item['model'] == 'core.snapshot']
        self.stdout.write(f"Seeding {len(snapshots)} Snapshots...")
        for item in snapshots:
            fields = item['fields']
            pk = item['pk']
            obj, created = Snapshot.objects.update_or_create(
                id=pk,
                defaults={
                    'date': fields['date'],
                    'title': fields['title'],
                    'snapshot_type': fields['snapshot_type'],
                    'image': fields['image'],
                    'is_featured': fields['is_featured'],
                    'linkedin_url': fields.get('linkedin_url', None),
                }
            )
            if created:
                stats['core.snapshot']['created'] += 1
            else:
                stats['core.snapshot']['updated'] += 1

        # Step 6: Seed ContactMessage records
        contact_messages = [item for item in data if item['model'] == 'core.contactmessage']
        self.stdout.write(f"Seeding {len(contact_messages)} Contact Messages...")
        for item in contact_messages:
            fields = item['fields']
            pk = item['pk']
            obj, created = ContactMessage.objects.update_or_create(
                id=pk,
                defaults={
                    'name': fields['name'],
                    'email': fields['email'],
                    'phone': fields['phone'],
                    'subject': fields['subject'],
                    'message': fields['message'],
                }
            )
            if created:
                stats['core.contactmessage']['created'] += 1
            else:
                stats['core.contactmessage']['updated'] += 1

        # Reset PostgreSQL primary key sequences to prevent duplicate key errors on subsequent additions
        self.stdout.write("Resetting PostgreSQL primary key sequences...")
        from io import StringIO
        from django.core.management import call_command
        out = StringIO()
        call_command('sqlsequencereset', 'core', stdout=out)
        sql = out.getvalue()
        if sql:
            with connection.cursor() as cursor:
                cursor.execute(sql)
            self.stdout.write(self.style.SUCCESS("PostgreSQL sequences reset successfully."))
        else:
            self.stdout.write("No sequences needed to be reset.")

        self.stdout.write(self.style.SUCCESS("\nSeeding report:"))
        for model, details in stats.items():
            self.stdout.write(f"- {model}: {details['created']} created, {details['updated']} updated.")
