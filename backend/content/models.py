from django.db import models
from django.utils.text import slugify
from django.utils.translation import gettext_lazy as _
from ckeditor.fields import RichTextField


class SiteSettings(models.Model):
    site_name = models.CharField(max_length=100, verbose_name=_("site name"), default="Spires")
    logo = models.ImageField(upload_to='site/', blank=True, verbose_name=_("logo"))
    favicon = models.ImageField(upload_to='site/', blank=True, verbose_name=_("favicon"))
    phone = models.CharField(max_length=50, verbose_name=_("phone"), default="+49 631 20561-100")
    email = models.EmailField(verbose_name=_("email"), default="info@brawosystems.com")
    address = models.CharField(max_length=200, blank=True, verbose_name=_("address"), default="Hamburg, Germany")
    google_url = models.URLField(blank=True, verbose_name=_("google url"))
    telegram_url = models.URLField(blank=True, verbose_name=_("telegram url"))
    whatsapp_url = models.URLField(blank=True, verbose_name=_("whatsapp url"))
    copyright_text = models.CharField(max_length=200, verbose_name=_("copyright text"), default="\u00a9 2026 Spires")
    hero_title = models.CharField(max_length=300, verbose_name=_("hero title"), default="A revolutionary technology for sanitation of sewage systems that changes the rules of the game!")
    hero_subtitle = models.CharField(max_length=400, verbose_name=_("hero subtitle"), default="Gain an advantage over your competitors with SP!RES!")
    hero_button_text = models.CharField(max_length=50, verbose_name=_("hero button text"), default="Contact us")
    hero_button_link = models.CharField(max_length=200, verbose_name=_("hero button link"), default="/contacts")
    hero_image = models.ImageField(upload_to='hero/', blank=True, verbose_name=_("hero image"))
    tech_block_title = models.CharField(max_length=200, verbose_name=_("tech block title"), default="Technology")
    tech_block_description = models.TextField(blank=True, verbose_name=_("tech block description"))
    tech_block_video_url = models.URLField(blank=True, verbose_name=_("tech block video url"))
    tech_block_button_text = models.CharField(max_length=50, verbose_name=_("tech block button text"), default="More detailed")
    tech_block_image = models.ImageField(upload_to='technology/', blank=True, verbose_name=_("tech block image"))
    about_title = models.CharField(max_length=200, verbose_name=_("about title"), default="SP!RES company")
    about_text = models.TextField(blank=True, verbose_name=_("about text"))
    about_image = models.ImageField(upload_to='about/', blank=True, verbose_name=_("about image"))
    solutions_promo_text = models.TextField(blank=True, verbose_name=_("solutions promo text"))
    solutions_page_title = models.CharField(max_length=200, verbose_name=_("solutions page title"), default="Solutions for all types of rehabilitation tasks")
    contacts_address = models.CharField(max_length=300, blank=True, verbose_name=_("contacts address"))
    contacts_phone = models.CharField(max_length=50, blank=True, verbose_name=_("contacts phone"))
    contacts_email = models.EmailField(blank=True, verbose_name=_("contacts email"))
    contacts_working_hours = models.CharField(max_length=200, blank=True, verbose_name=_("contacts working hours"))
    map_embed_url = models.URLField(blank=True, verbose_name=_("map embed url"), help_text=_("Google Maps embed URL"))
    meta_title = models.CharField(max_length=200, blank=True, verbose_name=_("meta title"))
    meta_description = models.TextField(blank=True, verbose_name=_("meta description"))

    under_construction_heading = models.CharField(max_length=200, verbose_name=_("under construction heading"), default="Creating the Future")
    under_construction_text = models.TextField(blank=True, verbose_name=_("under construction text"), default="Our site is undergoing renovations! We're preparing a new version. Don't forget to check back soon!")
    uc_contact_name = models.CharField(max_length=200, blank=True, verbose_name=_("u/c contact name"), default="Alex Lisnik")
    uc_contact_role = models.CharField(max_length=200, blank=True, verbose_name=_("u/c contact role"), default="Technical Director")
    uc_contact_phone_1 = models.CharField(max_length=50, blank=True, verbose_name=_("u/c contact phone 1"), default="+49 176 876 80 37")
    uc_contact_phone_2 = models.CharField(max_length=50, blank=True, verbose_name=_("u/c contact phone 2"), default="+971 58 546 36 91")
    uc_contact_email_1 = models.EmailField(blank=True, verbose_name=_("u/c contact email 1"), default="info@spire-s.com")
    uc_contact_email_2 = models.EmailField(blank=True, verbose_name=_("u/c contact email 2"), default="a.lisnik@spire-s.com")

    feedback_modal_title = models.CharField(max_length=200, verbose_name=_("feedback modal title"), default="Any other questions?")
    feedback_modal_text = models.TextField(blank=True, verbose_name=_("feedback modal text"), default="Fill out the form, and our specialist will answer any questions about the SP!RES technology, the cost of the equipment, or the terms of cooperation.")
    feedback_modal_image = models.ImageField(upload_to='site/', blank=True, verbose_name=_("feedback modal image"))

    not_found_title = models.CharField(max_length=200, verbose_name=_("404 page title"), default="404")
    not_found_text = models.TextField(blank=True, verbose_name=_("404 page text"), default="This page may have been deleted, its address has changed, or it is temporarily unavailable. Check the spelling of the link or go back to the main page.")
    not_found_button_text = models.CharField(max_length=50, verbose_name=_("404 button text"), default="Contact us")
    not_found_back_text = models.CharField(max_length=50, verbose_name=_("404 back text"), default="Go back to the main page")

    developed_by_text = models.CharField(max_length=200, blank=True, verbose_name=_("developed by text"), default="Developed by")

    footer_processing_text = models.CharField(max_length=100, verbose_name=_("footer processing text"), default="Processing of personal data")
    footer_agreement_text = models.CharField(max_length=100, verbose_name=_("footer agreement text"), default="User agreement")
    footer_privacy_text = models.CharField(max_length=100, verbose_name=_("footer privacy text"), default="Privacy policy")

    differences_hero_title = models.CharField(max_length=200, verbose_name=_("differences hero title"), default="SP!RES: A technology that has no analogues in the world")
    differences_hero_text = models.TextField(blank=True, verbose_name=_("differences hero text"), default="We do not just repair pipes — we have created a new standard for sanitation of sewage systems.")

    class Meta:
        verbose_name = _("Site settings")
        verbose_name_plural = _("Site settings")

    def __str__(self):
        return self.site_name

    def save(self, *args, **kwargs):
        self.pk = 1
        kwargs.pop('force_insert', None)
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class Advantage(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Advantage")
        verbose_name_plural = _("Advantages")
        ordering = ['order']

    def __str__(self):
        return self.title


class CompanyStat(models.Model):
    value = models.CharField(max_length=100, verbose_name=_("value"), help_text=_("e.g. > 3,000 meters"))
    label = models.CharField(max_length=300, verbose_name=_("label"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Company stat")
        verbose_name_plural = _("Company stats")
        ordering = ['order']

    def __str__(self):
        return self.value


class Technology(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    short_description = models.TextField(blank=True, verbose_name=_("short description"))
    description = models.TextField(verbose_name=_("description"))
    benefits = models.TextField(blank=True, verbose_name=_("benefits"), help_text=_("One benefit per line"))
    image = models.ImageField(upload_to='technology/', blank=True, verbose_name=_("image"))
    image_2 = models.ImageField(upload_to='technology/', blank=True, verbose_name=_("image 2"))
    image_3 = models.ImageField(upload_to='technology/', blank=True, verbose_name=_("image 3"))
    video_url = models.URLField(blank=True, verbose_name=_("video url"))
    video_url_2 = models.URLField(blank=True, verbose_name=_("video url 2"))
    video_url_3 = models.URLField(blank=True, verbose_name=_("video url 3"))
    stages_image = models.ImageField(upload_to='technology/', blank=True, verbose_name=_("stages image"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Technology")
        verbose_name_plural = _("Technologies")
        ordering = ['order']

    def __str__(self):
        return self.title


class TechnologyStep(models.Model):
    technology = models.ForeignKey(Technology, on_delete=models.CASCADE, related_name='steps', verbose_name=_("technology"))
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Technology step")
        verbose_name_plural = _("Technology steps")
        ordering = ['order']

    def __str__(self):
        return f'{self.technology.title} - {self.title}'


class OperatingCondition(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    icon = models.CharField(max_length=50, blank=True, verbose_name=_("icon"), help_text=_("Emoji or class name"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Operating condition")
        verbose_name_plural = _("Operating conditions")
        ordering = ['order']

    def __str__(self):
        return self.title


class Compatibility(models.Model):
    diameter = models.CharField(max_length=20, verbose_name=_("diameter"), help_text=_("e.g. DN100"))
    description = models.TextField(verbose_name=_("description"))
    image = models.ImageField(upload_to='compatibility/', verbose_name=_("image"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Compatibility")
        verbose_name_plural = _("Compatibilities")
        ordering = ['order']

    def __str__(self):
        return self.diameter


class Certificate(models.Model):
    title = models.CharField(max_length=200, blank=True, verbose_name=_("title"))
    image = models.ImageField(upload_to='certificates/', verbose_name=_("image"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Certificate")
        verbose_name_plural = _("Certificates")
        ordering = ['order']

    def __str__(self):
        return self.title or f'Certificate #{self.pk}'


class ComparisonRow(models.Model):
    criterion = models.CharField(max_length=300, verbose_name=_("criterion"))
    traditional_method = models.TextField(verbose_name=_("traditional method"))
    spires_method = models.TextField(verbose_name=_("spires method"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Comparison row")
        verbose_name_plural = _("Comparison rows")
        ordering = ['order']

    def __str__(self):
        return self.criterion


class Solution(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    full_description = models.TextField(blank=True, verbose_name=_("full description"))
    benefits = models.TextField(blank=True, verbose_name=_("benefits"), help_text=_("One benefit per line"))
    image = models.ImageField(upload_to='solutions/', blank=True, verbose_name=_("image"))
    economy_image = models.ImageField(upload_to='solutions/', blank=True, verbose_name=_("economy image"))
    gallery_image = models.ImageField(upload_to='solutions/', blank=True, verbose_name=_("gallery image"))
    advantages_image = models.ImageField(upload_to='solutions/', blank=True, verbose_name=_("advantages image"))
    economy_title = models.CharField(max_length=200, blank=True, verbose_name=_("economy title"))
    economy_description = models.TextField(blank=True, verbose_name=_("economy description"))
    advantages_title = models.CharField(max_length=200, blank=True, verbose_name=_("advantages title"))
    suitable_title = models.CharField(max_length=200, blank=True, verbose_name=_("suitable title"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Solution")
        verbose_name_plural = _("Solutions")

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class SolutionAdvantage(models.Model):
    solution = models.ForeignKey(Solution, on_delete=models.CASCADE, related_name='advantages', verbose_name=_("solution"))
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Solution advantage")
        verbose_name_plural = _("Solution advantages")
        ordering = ['order']

    def __str__(self):
        return f'{self.solution.title} - {self.title}'


class MaterialCategory(models.Model):
    name = models.CharField(max_length=200, verbose_name=_("name"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    description = models.TextField(blank=True, verbose_name=_("description"))
    image = models.ImageField(upload_to='materials/', blank=True, verbose_name=_("image"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Material category")
        verbose_name_plural = _("Material categories")
        ordering = ['order']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Material(models.Model):
    category = models.ForeignKey(MaterialCategory, on_delete=models.CASCADE, related_name='materials', verbose_name=_("category"))
    name = models.CharField(max_length=200, verbose_name=_("name"))
    description = models.TextField(verbose_name=_("description"))
    specifications = models.JSONField(default=dict, blank=True, verbose_name=_("specifications"))
    image = models.ImageField(upload_to='materials/', blank=True, verbose_name=_("image"))
    price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True, verbose_name=_("price"))
    article_number = models.CharField(max_length=100, blank=True, verbose_name=_("article number"))
    in_stock = models.BooleanField(default=True, verbose_name=_("in stock"))
    applications = models.TextField(blank=True, verbose_name=_("applications"), help_text=_("One application per line"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Material")
        verbose_name_plural = _("Materials")

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Training(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    full_content = models.TextField(blank=True, verbose_name=_("full content"))
    image = models.ImageField(upload_to='training/', verbose_name=_("image"))
    hero_image = models.ImageField(upload_to='training/', blank=True, verbose_name=_("hero image"))
    hero_button_text = models.CharField(max_length=50, blank=True, verbose_name=_("hero button text"), default="Get a training consultation")
    duration = models.CharField(max_length=100, blank=True, verbose_name=_("duration"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Training")
        verbose_name_plural = _("Training")

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class TrainingFormat(models.Model):
    training = models.ForeignKey(Training, on_delete=models.CASCADE, related_name='formats', blank=True, null=True, verbose_name=_("training"))
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(blank=True, verbose_name=_("description"))
    audience = models.CharField(max_length=300, blank=True, verbose_name=_("audience"), help_text=_("Who this format is for"))
    icon = models.CharField(max_length=50, blank=True, verbose_name=_("icon"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Training format")
        verbose_name_plural = _("Training formats")
        ordering = ['order']

    def __str__(self):
        return self.title


class TrainingBenefit(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Training benefit")
        verbose_name_plural = _("Training benefits")
        ordering = ['order']

    def __str__(self):
        return self.title


class TrainingSupport(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(blank=True, verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Training support")
        verbose_name_plural = _("Training supports")
        ordering = ['order']

    def __str__(self):
        return self.title


class TrainingKeyOutcome(models.Model):
    text = models.CharField(max_length=300, verbose_name=_("text"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Training key outcome")
        verbose_name_plural = _("Training key outcomes")
        ordering = ['order']

    def __str__(self):
        return self.text


class Case(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    client = models.CharField(max_length=200, blank=True, verbose_name=_("client"))
    description = models.TextField(verbose_name=_("description"))
    full_description = models.TextField(verbose_name=_("full description"))
    challenge = models.TextField(blank=True, verbose_name=_("challenge"))
    solution = models.TextField(blank=True, verbose_name=_("solution"))
    results = models.TextField(blank=True, verbose_name=_("results"))
    image = models.ImageField(upload_to='cases/', verbose_name=_("image"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    year = models.PositiveIntegerField(verbose_name=_("year"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))
    show_on_home = models.BooleanField(default=False, verbose_name=_("show on home"), help_text=_("Show on homepage"))
    key_parameters = models.JSONField(default=dict, blank=True, verbose_name=_("key parameters"))
    problems = models.JSONField(default=list, blank=True, verbose_name=_("problems"))
    objectives = models.JSONField(default=list, blank=True, verbose_name=_("objectives"))
    stages = models.JSONField(default=list, blank=True, verbose_name=_("stages"))
    related_cases = models.ManyToManyField('self', blank=True, symmetrical=False, verbose_name=_("related cases"))

    class Meta:
        verbose_name = _("Case")
        verbose_name_plural = _("Cases")
        ordering = ['-year']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Article(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    content = RichTextField(verbose_name=_("content"))
    excerpt = models.TextField(blank=True, verbose_name=_("excerpt"))
    image = models.ImageField(upload_to='articles/', verbose_name=_("image"))
    author = models.CharField(max_length=100, blank=True, verbose_name=_("author"))
    slug = models.SlugField(unique=True, blank=True, verbose_name=_("slug"))
    published_at = models.DateTimeField(auto_now_add=True, verbose_name=_("published at"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Article")
        verbose_name_plural = _("Articles")
        ordering = ['-published_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Distributor(models.Model):
    name = models.CharField(max_length=200, verbose_name=_("name"))
    city = models.CharField(max_length=200, blank=True, verbose_name=_("city"))
    phone = models.CharField(max_length=50, blank=True, verbose_name=_("phone"))
    email = models.EmailField(blank=True, verbose_name=_("email"))
    logo = models.ImageField(upload_to='distributors/', blank=True, verbose_name=_("logo"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Distributor")
        verbose_name_plural = _("Distributors")
        ordering = ['order']

    def __str__(self):
        return self.name


class FAQ(models.Model):
    question = models.CharField(max_length=300, verbose_name=_("question"))
    answer = models.TextField(verbose_name=_("answer"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_active = models.BooleanField(default=True, verbose_name=_("is active"))

    class Meta:
        verbose_name = _("FAQ")
        verbose_name_plural = _("FAQ")
        ordering = ['order']

    def __str__(self):
        return self.question


class Review(models.Model):
    author_name = models.CharField(max_length=200, verbose_name=_("author name"))
    author_position = models.CharField(max_length=200, blank=True, verbose_name=_("author position"))
    author_company = models.CharField(max_length=200, blank=True, verbose_name=_("author company"))
    text = models.TextField(verbose_name=_("text"))
    rating = models.PositiveSmallIntegerField(default=5, verbose_name=_("rating"))
    date = models.DateField(verbose_name=_("date"))
    image = models.ImageField(upload_to='reviews/', blank=True, verbose_name=_("image"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))
    show_on_home = models.BooleanField(default=False, verbose_name=_("show on home"), help_text=_("Show on homepage"))

    class Meta:
        verbose_name = _("Review")
        verbose_name_plural = _("Reviews")
        ordering = ['-date']

    def __str__(self):
        return f'{self.author_name} - {self.rating}/5'


class SiteContent(models.Model):
    key = models.CharField(max_length=100, unique=True, verbose_name=_("key"))
    title = models.CharField(max_length=200, blank=True, verbose_name=_("title"))
    content = RichTextField(blank=True, verbose_name=_("content"))
    image = models.ImageField(upload_to='site_content/', blank=True, verbose_name=_("image"))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_("updated at"))

    class Meta:
        verbose_name = _("Site content")
        verbose_name_plural = _("Site contents")

    def __str__(self):
        return self.title or self.key


class ContactMessage(models.Model):
    name = models.CharField(max_length=200, verbose_name=_("name"))
    email = models.EmailField(verbose_name=_("email"))
    phone = models.CharField(max_length=50, blank=True, verbose_name=_("phone"))
    message = models.TextField(verbose_name=_("message"))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_("created at"))
    is_read = models.BooleanField(default=False, verbose_name=_("is read"))

    class Meta:
        verbose_name = _("Contact message")
        verbose_name_plural = _("Contact messages")
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} - {self.email}'


class DifferenceFeature(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    description = models.TextField(verbose_name=_("description"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_wide = models.BooleanField(default=False, verbose_name=_("is wide"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Difference feature")
        verbose_name_plural = _("Difference features")
        ordering = ['order']

    def __str__(self):
        return self.title


class TechnologyDifference(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"))
    label = models.CharField(max_length=50, verbose_name=_("label"), help_text="e.g. [ Technology 1 ]")
    description = models.TextField(verbose_name=_("description"))
    image = models.ImageField(upload_to='technology/differences/', blank=True, verbose_name=_("image"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Technology difference")
        verbose_name_plural = _("Technology differences")
        ordering = ['order']

    def __str__(self):
        return self.title


class TechDifferenceBenefit(models.Model):
    technology = models.ForeignKey(TechnologyDifference, on_delete=models.CASCADE, related_name='benefits', verbose_name=_("technology"))
    text = models.CharField(max_length=300, verbose_name=_("text"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Tech difference benefit")
        verbose_name_plural = _("Tech difference benefits")
        ordering = ['order']

    def __str__(self):
        return self.text


class PrivacyPolicy(models.Model):
    title = models.CharField(max_length=200, verbose_name=_("title"), default="Privacy policy")
    content = RichTextField(blank=True, verbose_name=_("content"))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_("updated at"))

    class Meta:
        verbose_name = _("Privacy policy")
        verbose_name_plural = _("Privacy policy")

    def __str__(self):
        return "Privacy Policy"


class ContactPhone(models.Model):
    label = models.CharField(max_length=200, blank=True, verbose_name=_("label"))
    phone = models.CharField(max_length=50, verbose_name=_("phone"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Contact phone")
        verbose_name_plural = _("Contact phones")
        ordering = ['order']

    def __str__(self):
        return f'{self.label}: {self.phone}'


class ContactEmail(models.Model):
    label = models.CharField(max_length=200, blank=True, verbose_name=_("label"))
    email = models.EmailField(verbose_name=_("email"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))
    is_published = models.BooleanField(default=True, verbose_name=_("is published"))

    class Meta:
        verbose_name = _("Contact email")
        verbose_name_plural = _("Contact emails")
        ordering = ['order']

    def __str__(self):
        return f'{self.label}: {self.email}'


class CaseImage(models.Model):
    case = models.ForeignKey('Case', on_delete=models.CASCADE, related_name='gallery', verbose_name=_("case"))
    image = models.ImageField(upload_to='cases/gallery/', verbose_name=_("image"))
    title = models.CharField(max_length=200, blank=True, verbose_name=_("title"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Case image")
        verbose_name_plural = _("Case images")
        ordering = ['order']

    def __str__(self):
        return self.title or f'Image #{self.pk}'


class CaseResultComparison(models.Model):
    case = models.ForeignKey('Case', on_delete=models.CASCADE, related_name='result_comparisons', verbose_name=_("case"))
    criterion = models.CharField(max_length=200, verbose_name=_("criterion"))
    traditional_value = models.CharField(max_length=500, verbose_name=_("traditional value"))
    spires_value = models.CharField(max_length=500, verbose_name=_("spires value"))
    order = models.PositiveIntegerField(default=0, verbose_name=_("order"))

    class Meta:
        verbose_name = _("Case result comparison")
        verbose_name_plural = _("Case result comparisons")
        ordering = ['order']

    def __str__(self):
        return self.criterion
