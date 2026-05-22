from django.core.management.base import BaseCommand
from django.utils.text import slugify
from content.models import (
    SiteSettings, SiteContent, Advantage, CompanyStat,
    Technology, TechnologyStep, OperatingCondition, Compatibility,
    Certificate, ComparisonRow,
    Solution, SolutionAdvantage,
    MaterialCategory, Material,
    Training, TrainingFormat, TrainingBenefit, TrainingSupport,
    Case, Article, Review, FAQ, Distributor,
    DifferenceFeature, TechnologyDifference, TechDifferenceBenefit,
    TrainingKeyOutcome, ContactPhone, ContactEmail, CaseImage, CaseResultComparison,
    PrivacyPolicy,
)
from datetime import date, timedelta
from random import randint


class Command(BaseCommand):
    help = 'Seed database with initial data'

    def handle(self, *args, **options):
        self._site_settings()
        self._site_content()
        self._advantages()
        self._company_stats()
        self._technology()
        self._operating_conditions()
        self._compatibilities()
        self._comparison_rows()
        self._certificates()
        self._solutions()
        self._differences()
        self._material_categories()
        self._training()
        self._training_formats()
        self._training_benefits()
        self._training_support()
        self._training_key_outcomes()
        self._cases()
        self._articles()
        self._reviews()
        self._faq()
        self._distributors()
        self._contacts()
        self._privacy_policy()
        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))

    def _site_settings(self):
        SiteSettings.objects.update_or_create(pk=1, defaults={
            'site_name': 'Spires',
            'phone': '+49 631 20561-100',
            'email': 'info@brawosystems.com',
            'address': 'Hamburg, Germany',
            'copyright_text': '© 2026 Spires',
            'hero_title': 'A revolutionary technology for sanitation of sewage systems that changes the rules of the game!',
            'hero_subtitle': 'Gain an advantage over your competitors with SP!RES!',
            'tech_block_description': 'Our technology allows the repair of pipes with diameters DN100, DN125 and DN150 at a considerable distance of tens of meters from the point of entry into the main pipeline, even in hard-to-reach places.',
            'about_title': 'SP!RES company',
            'about_text': 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
            'contacts_address': 'Hamburg, Germany',
            'contacts_phone': '+49 631 20561-100',
            'contacts_email': 'info@brawosystems.com',
            'contacts_working_hours': 'Mon-Fri: 9:00 - 18:00',
            'under_construction_heading': 'Creating the Future',
            'under_construction_text': 'Our site is undergoing renovations! We are preparing a new version. Do not forget to check back soon!',
            'uc_contact_name': 'Alex Lisnik',
            'uc_contact_role': 'Technical Director',
            'uc_contact_phone_1': '+49 176 876 80 37',
            'uc_contact_phone_2': '+971 58 546 36 91',
            'uc_contact_email_1': 'info@spire-s.com',
            'uc_contact_email_2': 'a.lisnik@spire-s.com',
            'feedback_modal_title': 'Any other questions?',
            'feedback_modal_text': 'Fill out the form, and our specialist will answer any questions about the SP!RES technology, the cost of the equipment, or the terms of cooperation.',
            'not_found_title': '404',
            'not_found_text': 'This page may have been deleted, its address has changed, or it is temporarily unavailable.',
            'not_found_button_text': 'Contact us',
            'not_found_back_text': 'Go back to the main page',
            'developed_by_text': 'Developed by',
            'footer_processing_text': 'Processing of personal data',
            'footer_agreement_text': 'User agreement',
            'footer_privacy_text': 'Privacy policy',
        })

    def _site_content(self):
        items = [
            {
                'key': 'privacy_policy',
                'title': 'Privacy Policy',
                'content': '<h2>1. General Provisions</h2><p>This Privacy Policy defines the procedure for processing and protecting personal data of users of the SP!RES website.</p><h2>2. Collection of Personal Data</h2><p>We collect only the personal data that you voluntarily provide when filling out forms on our website: name, email address, phone number.</p><h2>3. Use of Data</h2><p>The data is used to process your requests, provide information about products and services, and improve the quality of service.</p><h2>4. Data Protection</h2><p>We take all necessary measures to protect personal data from unauthorized access.</p>',
            },
            {
                'key': 'user_agreement',
                'title': 'User Agreement',
                'content': '<h2>1. General Provisions</h2><p>This User Agreement governs the relationship between SP!RES and the website user.</p><h2>2. Use of the Site</h2><p>The user undertakes to use the site in accordance with applicable law.</p><h2>3. Intellectual Property</h2><p>All materials posted on the site are the intellectual property of the Company.</p>',
            },
            {
                'key': 'personal_data_processing',
                'title': 'Personal Data Processing',
                'content': '<p>We process your personal data in accordance with GDPR requirements. You have the right to access, rectify and erase your data.</p>',
            },
            {
                'key': 'differences_page',
                'title': 'Differences Page',
                'content': '<h2>SP!RES: A technology that has no analogues in the world</h2><p>We don\'t just repair pipes — we have created a new standard for sanitation of sewage systems. SP!RES is the result of many years of engineering development, a patented system that allows you to solve problems that are inaccessible to traditional methods.</p>',
            },
            {
                'key': 'under_construction',
                'title': 'Under Construction',
                'content': '<h2>Creating the Future</h2><p>Our site is undergoing renovations! We\'re preparing a new version. Don\'t forget to check back soon!</p><p>SP!RES - is a groundbreaking remote sewer rehabilitation technology that changes the game!</p>',
            },
            {
                'key': 'training_page',
                'title': 'Training Page',
                'content': '<h2>Learning how to work with the system</h2><p>SP!RES technology is effective only in the right hands. Even the most advanced equipment will not give the desired result without proper training.</p>',
            },
        ]
        for item in items:
            SiteContent.objects.update_or_create(key=item['key'], defaults=item)

    def _advantages(self):
        items = [
            ('Long service life with a guarantee', 'We use the most modern materials and patented technologies. We guarantee the result', 1),
            ('Compliance with European ESG standards', 'No harm to the soil, green areas and urban environment', 2),
            ('Customer interest', 'Municipalities, city utilities, etc', 3),
            ('Guaranteed payback', 'The investment repayment period is no more than 6 months', 4),
            ('Proven effectiveness', 'More than 3,000 meters of pipes were restored in 2021-2025 alone', 5),
            ('A patented and certified system', 'There are no analogues in the world. It works in any conditions and at any time of the year', 6),
        ]
        for i, (title, desc, order) in enumerate(items):
            Advantage.objects.update_or_create(
                title=title,
                defaults={'description': desc, 'order': order, 'is_published': True},
            )

    def _company_stats(self):
        items = [
            ('> 3,000 meters', 'The pipes were repaired using SP!RES only in 2021-2025.', 1),
            ('10 years', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry', 2),
            ('> 167', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry', 3),
            ('> 650', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry', 4),
        ]
        for value, label, order in items:
            CompanyStat.objects.update_or_create(
                value=value, defaults={'label': label, 'order': order},
            )

    def _technology(self):
        tech, _ = Technology.objects.update_or_create(
            title='Pipe Inversion Technology',
            defaults={
                'short_description': 'The system of remote restoration of sewage systems',
                'description': 'Our technology allows the repair of pipes with diameters of DN100, DN125 and DN150 at a considerable distance of tens of meters from the point of entry into the main pipeline, even in hard-to-reach places.',
                'benefits': 'without excavation\nwithout large financial investments\nwithout restoration of landscaping\nwithout access to private property',
                'order': 1,
                'is_published': True,
            },
        )
        steps_data = [
            ('Inspection and Assessment', 'CCTV inspection of the pipeline to assess damage and determine repair parameters', 1),
            ('Preparation', 'Cleaning the pipeline and preparing the liner impregnated with resin', 2),
            ('Inversion', 'The liner is inverted under air pressure into the damaged pipe section', 3),
            ('Curing', 'Hot water or steam cures the resin, forming a new pipe within the old one', 4),
            ('Final Inspection', 'CCTV inspection confirms the quality of the newly formed pipe', 5),
        ]
        TechnologyStep.objects.filter(technology=tech).delete()
        for title, desc, order in steps_data:
            TechnologyStep.objects.create(technology=tech, title=title, description=desc, order=order)

    def _operating_conditions(self):
        items = [
            ('Temperature Range', 'Operating temperature from -20°C to +50°C', '🌡️', 1),
            ('Humidity', 'Up to 95% without condensation', '💧', 2),
            ('Pressure Rating', 'Designed for standard sewage system pressure', '⚡', 3),
            ('Service Life', 'At least 10 years when operating conditions are met', '⏱️', 4),
        ]
        for i, (title, desc, icon, order) in enumerate(items):
            OperatingCondition.objects.update_or_create(
                title=title, defaults={'description': desc, 'icon': icon, 'order': order},
            )

    def _compatibilities(self):
        items = [
            ('DN100', 'For pipes with diameter 100mm. Ideal for residential connections.', 1),
            ('DN125', 'For pipes with diameter 125mm. Suitable for multi-family buildings.', 2),
            ('DN150', 'For pipes with diameter 150mm. Designed for commercial applications.', 3),
        ]
        for diameter, desc, order in items:
            Compatibility.objects.update_or_create(
                diameter=diameter, defaults={'description': desc, 'order': order},
            )

    def _comparison_rows(self):
        items = [
            ('The need for excavation', 'Dismantling and opening of the ground is required', 'Complete absence', 1),
            ('Access to a private area', 'Required, requires approval', 'Not required', 2),
            ('Restoration of landscaping', 'Required (asphalt, lawns)', 'Not required', 3),
            ('Staff', 'A team of workers is required', 'Up to 3 trained operators', 4),
            ('Service life', '10-15 years depending on materials', '50+ years', 5),
        ]
        for criterion, traditional, spires, order in items:
            ComparisonRow.objects.update_or_create(
                criterion=criterion,
                defaults={'traditional_method': traditional, 'spires_method': spires, 'order': order},
            )

    def _certificates(self):
        for i in range(1, 5):
            Certificate.objects.update_or_create(
                title=f'Certificate {i}',
                defaults={'order': i},
            )

    def _solutions(self):
        solutions_data = [
            {
                'title': 'For municipalities and public utilities',
                'description': 'Repair of sewers and house connections without excavation, without access to private territories and without complaints from residents. Ideal for dense urban areas and historical centers.',
                'full_description': 'The repair of sewer networks in the city is always a challenge: the need for approvals, access to private property, the discontent of residents and the endless restoration of landscaping. SP!RES completely changes this approach.\n\nOur technology allows you to carry out sanitation remotely, without entering the territory of households and without opening the asphalt. The work is carried out from existing observation wells as quickly and unnoticeably as possible for the townspeople.',
                'slug': 'municipalities',
                'economy_title': 'Economic efficiency for the city budget',
                'economy_description': 'Traditional excavation repairs require huge costs: machinery, a team of workers, restoration of lawns and roads, compensation for residents. SP!RES excludes these expense items',
                'advantages_title': 'Why do municipalities choose SP!RES',
                'suitable_title': 'Who is this solution suitable for?',
                'economy_items': [
                    ('Up to 70% budget savings', 'due to the lack of excavation work'),
                    ('Reduction of repair time', 'from weeks to several hours'),
                    ('Minimum staff', 'only 2-3 trained operators instead of a team of workers'),
                    ('Lack of social benefits and compensations', 'Residents just do not notice the repairs'),
                ],
                'advantages': [
                    ('Without access to private property', 'no need to search for owners and get permissions'),
                    ('Without noise and overlap', 'the renovation goes unnoticed by city life'),
                    ('Preservation of green areas and infrastructure', 'no harm to the soil and plantings'),
                    ('Compliance with ESG standards', 'environmental friendliness and social responsibility'),
                    ('Transparency and accountability', 'detailed PDF report for regulatory authorities'),
                ],
                'audience': [
                    'City administrations and municipalities',
                    'Utilities and water utilities',
                    'Management companies of apartment buildings',
                    'Contractors that carry out municipal orders',
                ],
            },
            {
                'title': 'For management companies and HOAs',
                'description': 'Restoration of pipes with a diameter of DN100-150 in basements, under foundations and on house plots. Minimum approvals, no dismantling of floors and landscaping',
                'full_description': 'Management companies face the challenge of repairing pipes in basements, under foundations, and on private property. Traditional methods require access to apartments, dismantling of floors, and landscaping restoration.\n\nSP!RES technology enables pipe rehabilitation without entering apartments or digging up yards. The work is done through existing inspection points, minimizing disruption to residents.',
                'slug': 'management-companies',
                'economy_title': 'Cost efficiency for management companies',
                'economy_description': 'Traditional repairs involve significant costs: contractor services, dismantling, restoration, and resident compensation. SP!RES eliminates most of these expenses.',
                'advantages_title': 'Why management companies choose SP!RES',
                'suitable_title': 'Who is this solution suitable for?',
                'economy_items': [
                    ('Up to 60% cost reduction', 'by eliminating excavation and restoration'),
                    ('Minimal resident disputes', 'no need to access private property'),
                    ('Fast completion', 'most repairs done in a single day'),
                    ('No landscaping damage', 'lawns, gardens and pathways stay intact'),
                ],
                'advantages': [
                    ('No apartment access needed', 'work is done from external inspection wells'),
                    ('No floor dismantling', 'basement pipes repaired without opening floors'),
                    ('Quick approval process', 'no need for resident consent for entry'),
                    ('Undisrupted living', 'residents continue normal life during repairs'),
                    ('Long-term solution', '50+ year service life of rehabilitated pipes'),
                ],
                'audience': [
                    'Property management companies',
                    'Homeowners associations (HOAs)',
                    'Housing cooperatives',
                    'Building maintenance services',
                ],
            },
            {
                'title': 'For industrial enterprises and factories',
                'description': 'Sanitation of pipes in hard-to-reach places, under equipment and in cramped conditions of workshops. Quick repairs without stopping production',
                'full_description': 'Industrial facilities have complex pipe networks running under equipment, through workshops, and in hard-to-reach areas. Shutting down production for repairs is extremely costly.\n\nSP!RES trenchless technology allows pipe rehabilitation without stopping production, moving equipment, or excavating concrete floors. Repairs are carried out quickly through existing access points.',
                'slug': 'industrial-enterprises',
                'economy_title': 'Industrial efficiency with SP!RES',
                'economy_description': 'Production downtime costs factories thousands per hour. SP!RES eliminates the need for shutdowns, equipment relocation, and floor restoration.',
                'advantages_title': 'Why industrial facilities choose SP!RES',
                'suitable_title': 'Who is this solution suitable for?',
                'economy_items': [
                    ('Zero production downtime', 'repairs carried out during operation'),
                    ('No equipment relocation', 'pipes reached through existing manholes'),
                    ('Rapid installation', 'completed in hours, not days'),
                    ('Minimal crew required', 'just 2-3 trained operators'),
                ],
                'advantages': [
                    ('Production continues uninterrupted', 'no shutdowns during repairs'),
                    ('No floor demolition', 'concrete floors stay intact'),
                    ('Access to tight spaces', 'pipes under machinery and in crawlspaces'),
                    ('Chemical resistant', 'liners withstand industrial effluents'),
                    ('Quick ROI', 'savings from avoided downtime'),
                ],
                'audience': [
                    'Chemical plants',
                    'Food processing facilities',
                    'Manufacturing plants',
                    'Power generation facilities',
                ],
            },
        ]

        for idx, data in enumerate(solutions_data):
            economy = data.pop('economy_items')
            advantages = data.pop('advantages')
            audience = data.pop('audience')
            sol, _ = Solution.objects.update_or_create(
                title=data['title'],
                defaults={**data, 'is_published': True},
            )
            # Delete old advantages and recreate
            SolutionAdvantage.objects.filter(solution=sol).delete()
            order = 1
            for title, desc in economy:
                SolutionAdvantage.objects.create(solution=sol, title=title, description=desc, order=order)
                order += 1
            for title, desc in advantages:
                SolutionAdvantage.objects.create(solution=sol, title=title, description=desc, order=order)
                order += 1
            for title in audience:
                SolutionAdvantage.objects.create(solution=sol, title=title, description='', order=order)
                order += 1

    def _differences(self):
        features = [
            ('Remote sanitation', 'repairs at a distance of tens of meters from the entry point', 1, False),
            ('Lack of excavation', 'no dismantling, restoration of landscaping and approvals', 2, False),
            ('Legally relevant reporting', 'automatic PDF report with process parameters', 3, False),
            ('Economic efficiency', 'payback period from 1.5 to 6 months', 4, False),
            ('All-season', 'work at any time of the year, regardless of the direction of flow', 5, True),
        ]
        for title, desc, order, is_wide in features:
            DifferenceFeature.objects.update_or_create(
                title=title, defaults={'description': desc, 'order': order, 'is_wide': is_wide, 'is_published': True},
            )

        tech_data = [
            {
                'label': '[ Technology 1 ]',
                'title': 'Intelligent control system with the exclusion of the human factor',
                'description': 'SP!RES is equipped with a built-in control computer that fully controls the sanitation process in real time. Three sensors continuously monitor pressure, temperature, and time intervals. The system automatically performs the inversion and polymerization process, eliminating operator errors and ensuring perfect results.',
                'order': 1,
            },
            {
                'label': '[ Technology 2 ]',
                'title': 'Creating a new pipe inside the old one by pressure inversion method',
                'description': 'Unlike standard broaching methods, SP!RES uses inversion technology: the liner is turned out under pressure directly inside the repaired area. A special calibration sleeve presses the material against the walls of the pipe, ensuring a tight fit and the formation of a perfectly smooth inner layer without wrinkles and gaps.',
                'order': 2,
            },
            {
                'label': '[ Technology 3 ]',
                'title': 'Rehabilitation of house and private connections without access to the property',
                'description': 'The main difference between SP!RES is the ability to repair branches and horizontal sections at a considerable distance from the main highway. You do not need to enter a private area, negotiate with residents, or open floors in basements. All work is carried out remotely through existing inspection wells.',
                'order': 3,
            },
            {
                'label': '[ Technology 4 ]',
                'title': 'Automatic technical report with evidence base',
                'description': 'At the end of the work, SP!RES generates a detailed PDF report that includes all the actual process parameters: pressure graphs, temperatures, timestamps. This document has full legal force and can be provided to the customer, regulatory authorities, management companies and insurance companies. Generation in different languages is available.',
                'order': 4,
            },
        ]
        benefits_texts = [
            'without excavation',
            'without large financial investments',
            'without restoration of landscaping',
            'without access to private property',
        ]
        for data in tech_data:
            tech, _ = TechnologyDifference.objects.update_or_create(
                label=data['label'],
                defaults={'title': data['title'], 'description': data['description'], 'order': data['order'], 'is_published': True},
            )
            TechDifferenceBenefit.objects.filter(technology=tech).delete()
            for i, text in enumerate(benefits_texts):
                TechDifferenceBenefit.objects.create(technology=tech, text=text, order=i + 1)

    def _material_categories(self):
        categories = ['Liners', 'Resins', 'Equipment', 'Accessories']
        for i, name in enumerate(categories):
            cat, _ = MaterialCategory.objects.update_or_create(
                name=name,
                defaults={'slug': slugify(name), 'order': i, 'description': f'{name} category'},
            )
            for j in range(1, 4):
                Material.objects.update_or_create(
                    name=f'{name} Item {j}',
                    defaults={
                        'category': cat,
                        'description': f'High-quality {name.lower()} for pipeline repair',
                        'price': randint(50, 500),
                        'slug': slugify(f'{name} Item {j}'),
                        'is_published': True,
                    },
                )

    def _training(self):
        training, _ = Training.objects.update_or_create(
            title='Learning how to work with the system',
            defaults={
                'description': 'SP!RES technology is effective only in the right hands. We offer a full-fledged training course for your specialists, which guarantees the correct application of the system and maximum results at the facilities.',
                'full_content': 'The training is designed to turn your team into experts in trenchless rehabilitation in the shortest possible time. You get not just instructions, but constant support and access to relevant materials.',
                'duration': '5 days',
                'hero_button_text': 'Get a training consultation',
                'is_published': True,
            },
        )

    def _training_formats(self):
        items = [
            ('Video Lessons', 'Recorded video lessons with detailed demonstrations of each stage of the repair process.', 'Self-paced learners', '🎥', 1),
            ('Offline Course', 'In-person training at our facility with hands-on practice on real equipment.', 'Professional teams', '🏛️', 2),
            ('Certification', 'Official certification program with examination and SP!RES certificate.', 'Certified specialists', '📜', 3),
        ]
        for title, desc, audience, icon, order in items:
            TrainingFormat.objects.update_or_create(
                title=title,
                defaults={'description': desc, 'audience': audience, 'icon': icon, 'order': order},
            )

    def _training_benefits(self):
        items = [
            ('Practical Skills', 'Hands-on training with real equipment and materials', 1),
            ('Expert Instructors', 'Training by certified SP!RES specialists with years of field experience', 2),
            ('Official Certificate', 'Get an official SP!RES certificate upon completion', 3),
            ('Post-training Support', 'Ongoing support and consultation after the course', 4),
        ]
        for title, desc, order in items:
            TrainingBenefit.objects.update_or_create(
                title=title, defaults={'description': desc, 'order': order},
            )

    def _training_support(self):
        items = [
            ('Video Library Access', 'Lifetime access to all training video materials', 1),
            ('Expert Consultation', 'Direct consultation with SP!RES experts', 2),
            ('Service Center Network', 'Access to SP!RES service centers worldwide', 3),
            ('Mobile Application', 'SP!RES mobile app for field reference', 4),
        ]
        for title, desc, order in items:
            TrainingSupport.objects.update_or_create(
                title=title, defaults={'description': desc, 'order': order},
            )

    def _training_key_outcomes(self):
        items = [
            'Your employees work confidently with the SP!RES system',
            'The human factor is eliminated due to the understanding of automated processes',
            'Improving customer service quality',
            'Official certification of specialists',
        ]
        for i, text in enumerate(items):
            TrainingKeyOutcome.objects.update_or_create(text=text, defaults={'order': i + 1})

    def _cases(self):
        case1, _ = Case.objects.update_or_create(
            title='Sanitation of sewer connections in the historic center of Hamburg',
            defaults={
                'client': 'Municipality of Hamburg',
                'description': 'Repair of 12 DN150 diameter house connections in a densely built-up area of the 19th century. The work was carried out without access to the basements of residential buildings, without excavation and without coordination with residents. SP!RES technology allowed to restore the tightness of the pipelines, preserving the historical infrastructure.',
                'full_description': 'The first stage was a TV inspection of all 12 issues. This made it possible to accurately determine the damage sites, pipe diameters and the length of the areas requiring rehabilitation.',
                'challenge': 'Access to the pipes is possible only through the basements of residential buildings. Excavations required coordination with the Department of Architecture.',
                'solution': 'SP!RES technology was used to repair the pipe from the inside without excavation.',
                'results': 'Pipe restored successfully. No resident relocation required. 60% cost savings.',
                'year': 2025,
                'is_published': True,
                'show_on_home': True,
                'key_parameters': {
                    'Diameter (nominal)': 'DN100',
                    'Wall thickness after polymerization': '4 mm',
                    'Length (available options)': '3 m, 6 m, 9 m, 12 m',
                    'Base material': 'Polyester (PES)',
                },
                'problems': [
                    'Access to the pipes is possible only through the basements of residential buildings',
                    'Excavations required coordination with the Department of Architecture',
                    'Residents opposed noisy work and the dismantling of coverings',
                    'The traditional repair method required the relocation of residents',
                    'The city budget was limited',
                ],
                'objectives': [
                    'To restore the tightness of 12 outlets without access to basements',
                    'Exclude excavation and damage to historical paving stones',
                    'To carry out the work as inconspicuously as possible for residents',
                    'Meet a tight deadline',
                    'Get a documentary confirmation of the repair quality',
                ],
                'stages': [
                    {'title': 'Preparatory stage', 'description': 'TV inspection of all 12 issues to determine damage sites, pipe diameters and length requiring rehabilitation.', 'order': 1},
                    {'title': 'Main stage', 'description': 'The liners were inverted under air pressure into each damaged pipe section. Hot water cured the resin.', 'order': 2},
                ],
            },
        )
        # Result comparisons
        comparisons_data = [
            ('Deadlines', '3-4 weeks', '3 days'),
            ('The need for excavation', 'Yes (paving stones, lawns)', 'No'),
            ('Access to the basements', 'Yes (12 approvals)', 'No'),
            ('Complaints from residents', 'High risk', '0 complaints'),
            ('Budget', '100%', '65% savings'),
            ('Reporting', 'Photos, acts', 'Legally valid PDF'),
        ]
        for i, (criterion, traditional, spires) in enumerate(comparisons_data):
            CaseResultComparison.objects.update_or_create(
                case=case1, criterion=criterion,
                defaults={'traditional_value': traditional, 'spires_value': spires, 'order': i + 1},
            )

        for year in [2024, 2025]:
            for i in range(2, 4):
                c, _ = Case.objects.update_or_create(
                    title=f'Pipeline Repair Project {year}-{i}',
                    defaults={
                        'client': f'Client Company {i}',
                        'description': f'Successful pipeline repair using SP!RES technology in {year}.',
                        'year': year,
                        'is_published': True,
                        'show_on_home': False,
                    },
                )
                case1.related_cases.add(c)

    def _articles(self):
        article_data = [
            {
                'title': 'How inversion sanitation works: a detailed guide to SP!RES technology',
                'slug': 'how-inversion-sanitation-works',
                'excerpt': 'We analyze step by step the process of creating a new pipe inside the old one using the inversion method. From liner broaching to final polymerization and report generation.',
                'content': '<h3>What is inversion sanitation?</h3><p>Inversion (from Latin inversio) is the process of turning a flexible sleeve (liner) under pressure inside a damaged pipeline. Unlike traditional broaching methods, where the material is simply dragged through the pipe, inversion allows the liner to fit snugly against the walls, repeating all bends and irregularities.</p><h4>Stage 1: Preparation and diagnosis</h4><p>TV inspection of the pipeline to assess damage and determine repair parameters. The pipes are hydrodynamically cleaned of deposits before the liner is installed.</p><h4>Stage 2: Broaching the liner in a straight position</h4><p>A special liner (sleeve) is placed inside the system and stretched in a straight line using a cable to the repair site.</p><h4>Specifications:</h4><table><tr><th>Parameter</th><th>Value</th></tr><tr><td>Diameter (nominal)</td><td>DN100</td></tr><tr><td>Wall thickness after polymerization</td><td>4 mm</td></tr><tr><td>Length (available options)</td><td>3 m, 6 m, 9 m, 12 m</td></tr><tr><td>Base material</td><td>Polyester (PES)</td></tr></table>',
                'author': 'SP!RES Team',
            },
        ]
        for i, data in enumerate(article_data):
            Article.objects.update_or_create(
                title=data['title'],
                defaults={
                    'content': data.get('content', ''),
                    'excerpt': data.get('excerpt', ''),
                    'author': data.get('author', ''),
                    'slug': data.get('slug', slugify(data['title'])[:50]),
                    'is_published': True,
                },
            )
        for i in range(2, 9):
            Article.objects.update_or_create(
                title=f'Article about pipeline repair #{i}',
                defaults={
                    'content': f'<h2>Article #{i}</h2><p>Comprehensive article about modern pipeline repair technologies and SP!RES innovative approach.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>',
                    'excerpt': f'Learn about innovative pipeline repair technologies.',
                    'author': f'Author {i}',
                    'slug': slugify(f'Article about pipeline repair #{i}'),
                    'is_published': True,
                },
            )

    def _reviews(self):
        companies = ['WV Peine', 'Wasserverband Gifhorn']
        for company in companies:
            for i in range(2):
                Review.objects.update_or_create(
                    author_company=company,
                    date=date.today() - timedelta(days=randint(1, 365)),
                    defaults={
                        'author_name': company,
                        'text': 'I would like to express my sincere gratitude to SP!RES for the outstanding work done by its specialists. A significant number of pipelines have been successfully restored, which has significantly improved the quality of our sewage infrastructure. Thanks to the new repair method used by SP!RES, the work is carried out with maximum comfort for residents.',
                        'rating': 5,
                        'is_published': True,
                        'show_on_home': True,
                    },
                )

    def _faq(self):
        items = [
            ('What is the warranty period?', 'Standard warranty period is 10 years from the date of installation. The warranty covers defects in materials and workmanship under normal operating conditions.', 1),
            ('What pipe diameters are supported?', 'SP!RES technology supports pipe diameters DN100, DN125, and DN150, covering most residential and commercial applications.', 2),
            ('How long does the repair take?', 'Typical repair takes 4-6 hours from setup to completion, depending on the length and complexity of the section being repaired.', 3),
            ('Is excavation required?', 'No, SP!RES technology is trenchless. Access is needed only at the entry point to the main pipeline, typically through an existing manhole.', 4),
            ('What materials are used?', 'We use high-strength polyester liners impregnated with heat-cured unsaturated polyester resin, providing a durable and corrosion-resistant pipe lining.', 5),
        ]
        for question, answer, order in items:
            FAQ.objects.update_or_create(
                question=question, defaults={'answer': answer, 'order': order, 'is_active': True},
            )

    def _distributors(self):
        cities = ['Berlin', 'Munich', 'Hamburg', 'Cologne']
        for i, city in enumerate(cities):
            Distributor.objects.update_or_create(
                name=f'Distributor {city}',
                defaults={
                    'city': city,
                    'phone': f'+49 30 12345{i+1}',
                    'email': f'info@{city.lower()}.de',
                    'order': i,
                },
            )

    def _contacts(self):
        phones = [
            ('Laurent Barbereau, Chief Executive Officer (CEO)', '+49 631 20561-100', 1),
            ('Alexey Lisnik, Technical Director', '+49 176 876 80 37', 2),
            ('Common support line', '+49 631 20561-100', 3),
        ]
        for label, phone, order in phones:
            ContactPhone.objects.update_or_create(label=label, defaults={'phone': phone, 'order': order, 'is_published': True})

        emails = [
            ('General questions', 'info@brawosystems.com', 1),
            ('Technical support', 'support@spires.com', 2),
            ('Sales Department', 'sales@spires.com', 3),
        ]
        for label, email, order in emails:
            ContactEmail.objects.update_or_create(label=label, defaults={'email': email, 'order': order, 'is_published': True})

        for i in range(1, 13):
            Distributor.objects.update_or_create(
                name=f'Distributor {i}',
                defaults={'order': i},
            )

    def _privacy_policy(self):
        PrivacyPolicy.objects.update_or_create(pk=1, defaults={
            'title': 'Privacy policy',
            'content': '<h2>1. General provisions</h2><p>This privacy policy applies to all information that SP!RES may receive about the User while using the website.</p><h2>2. Collection of personal data</h2><p>We collect: name, phone number, email address.</p><h2>3. Purposes of data processing</h2><p>Personal data is processed for: processing user requests, sending commercial offers, improving service quality.</p><h2>4. Data protection</h2><p>We take necessary organizational and technical measures to protect personal data from unauthorized access.</p><h2>5. User rights</h2><p>You have the right to request information about your personal data, as well as demand its deletion or correction.</p>',
        })
