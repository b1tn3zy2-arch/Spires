from django.core.management import call_command
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Load test data from fixtures/test_data.json'

    def handle(self, *args, **options):
        self.stdout.write('Loading test data...')
        call_command('loaddata', 'test_data')
        self.stdout.write(self.style.SUCCESS('Test data loaded successfully!'))
