from django.contrib import admin
from adminsortable2.admin import SortableAdminBase, SortableInlineAdminMixin
from .models import (
    SiteSettings, SiteContent, Advantage, CompanyStat,
    Technology, TechnologyStep, OperatingCondition, Compatibility,
    Certificate, ComparisonRow,
    Solution, SolutionAdvantage,
    MaterialCategory, Material,
    Training, TrainingFormat, TrainingBenefit, TrainingSupport,
    Case, Article, ContactMessage, Review, FAQ, Distributor,
    DifferenceFeature, TechnologyDifference, TechDifferenceBenefit,
    TrainingKeyOutcome, ContactPhone, ContactEmail, CaseImage, CaseResultComparison,
    PrivacyPolicy,
)


# ─── SiteSettings (singleton) ─────────────────────────────────────────────────

@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('site_name', 'phone', 'email', 'address')

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


# ─── SiteContent ──────────────────────────────────────────────────────────────

@admin.register(SiteContent)
class SiteContentAdmin(admin.ModelAdmin):
    list_display = ('key', 'title', 'updated_at')
    search_fields = ('key', 'title', 'content')


# ─── Home page: Advantages & Stats ───────────────────────────────────────────

@admin.register(Advantage)
class AdvantageAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_published')
    list_editable = ('order', 'is_published')
    list_filter = ('is_published',)


@admin.register(CompanyStat)
class CompanyStatAdmin(admin.ModelAdmin):
    list_display = ('value', 'label', 'order')
    list_editable = ('order',)


# ─── Technology ───────────────────────────────────────────────────────────────

class TechnologyStepInline(SortableInlineAdminMixin, admin.TabularInline):
    model = TechnologyStep
    extra = 1
    fields = ('title', 'description', 'order')


@admin.register(Technology)
class TechnologyAdmin(SortableAdminBase, admin.ModelAdmin):
    list_display = ('title', 'order', 'is_published')
    list_editable = ('order', 'is_published')
    list_filter = ('is_published',)
    search_fields = ('title', 'description')
    inlines = [TechnologyStepInline]


@admin.register(TechnologyStep)
class TechnologyStepAdmin(admin.ModelAdmin):
    list_display = ('title', 'technology', 'order')
    list_filter = ('technology',)
    list_editable = ('order',)


@admin.register(OperatingCondition)
class OperatingConditionAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


@admin.register(Compatibility)
class CompatibilityAdmin(admin.ModelAdmin):
    list_display = ('diameter', 'order')
    list_editable = ('order',)


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


@admin.register(ComparisonRow)
class ComparisonRowAdmin(admin.ModelAdmin):
    list_display = ('criterion', 'traditional_method', 'spires_method', 'order')
    list_editable = ('order',)


# ─── Solutions ────────────────────────────────────────────────────────────────

class SolutionAdvantageInline(SortableInlineAdminMixin, admin.TabularInline):
    model = SolutionAdvantage
    extra = 1
    fields = ('title', 'description', 'order')


@admin.register(Solution)
class SolutionAdmin(SortableAdminBase, admin.ModelAdmin):
    list_display = ('title', 'slug', 'is_published')
    list_filter = ('is_published',)
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    inlines = [SolutionAdvantageInline]


@admin.register(SolutionAdvantage)
class SolutionAdvantageAdmin(admin.ModelAdmin):
    list_display = ('title', 'solution', 'order')
    list_filter = ('solution',)
    list_editable = ('order',)


# ─── Materials ────────────────────────────────────────────────────────────────

@admin.register(MaterialCategory)
class MaterialCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'order')
    list_editable = ('order',)
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Material)
class MaterialAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'in_stock', 'is_published')
    list_filter = ('category', 'is_published', 'in_stock')
    search_fields = ('name', 'description')
    list_editable = ('in_stock', 'is_published')


# ─── Training ─────────────────────────────────────────────────────────────────

class TrainingFormatInline(SortableInlineAdminMixin, admin.TabularInline):
    model = TrainingFormat
    extra = 1
    fields = ('title', 'description', 'audience', 'icon', 'order')


@admin.register(Training)
class TrainingAdmin(SortableAdminBase, admin.ModelAdmin):
    list_display = ('title', 'duration', 'is_published')
    list_filter = ('is_published',)
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    inlines = [TrainingFormatInline]


@admin.register(TrainingFormat)
class TrainingFormatAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


@admin.register(TrainingBenefit)
class TrainingBenefitAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


@admin.register(TrainingSupport)
class TrainingSupportAdmin(admin.ModelAdmin):
    list_display = ('title', 'order')
    list_editable = ('order',)


# ─── Cases ────────────────────────────────────────────────────────────────────

class CaseImageInline(admin.TabularInline):
    model = CaseImage
    extra = 1
    fields = ('image', 'title', 'order')


class CaseResultComparisonInline(admin.TabularInline):
    model = CaseResultComparison
    extra = 1
    fields = ('criterion', 'traditional_value', 'spires_value', 'order')


@admin.register(Case)
class CaseAdmin(admin.ModelAdmin):
    list_display = ('title', 'client', 'year', 'is_published', 'show_on_home')
    list_filter = ('is_published', 'show_on_home', 'year')
    search_fields = ('title', 'client', 'description')
    list_editable = ('is_published', 'show_on_home')
    prepopulated_fields = {'slug': ('title',)}
    inlines = [CaseImageInline, CaseResultComparisonInline]
    filter_horizontal = ('related_cases',)


@admin.register(CaseImage)
class CaseImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'case', 'order')
    list_editable = ('order',)


@admin.register(CaseResultComparison)
class CaseResultComparisonAdmin(admin.ModelAdmin):
    list_display = ('criterion', 'case', 'order')
    list_editable = ('order',)


@admin.register(PrivacyPolicy)
class PrivacyPolicyAdmin(admin.ModelAdmin):
    list_display = ('title', 'updated_at')

    def has_add_permission(self, request):
        return not PrivacyPolicy.objects.exists()


# ─── Articles ─────────────────────────────────────────────────────────────────

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'published_at', 'is_published')
    list_filter = ('is_published', 'published_at')
    search_fields = ('title', 'content', 'author')
    prepopulated_fields = {'slug': ('title',)}


# ─── Reviews ──────────────────────────────────────────────────────────────────

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('author_name', 'author_company', 'rating', 'date', 'is_published', 'show_on_home')
    list_filter = ('is_published', 'show_on_home', 'rating')
    list_editable = ('is_published', 'show_on_home')


# ─── FAQ ──────────────────────────────────────────────────────────────────────

@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ('question', 'order', 'is_active')
    list_filter = ('is_active',)
    list_editable = ('order', 'is_active')


# ─── Distributors ─────────────────────────────────────────────────────────────

@admin.register(Distributor)
class DistributorAdmin(admin.ModelAdmin):
    list_display = ('name', 'city', 'phone', 'email', 'order')
    list_editable = ('order',)
    search_fields = ('name', 'city')


# ─── Contact Messages ─────────────────────────────────────────────────────────

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    readonly_fields = ('name', 'email', 'phone', 'message', 'created_at')
    list_editable = ('is_read',)


# ─── Differences ────────────────────────────────────────────────────────────────

@admin.register(DifferenceFeature)
class DifferenceFeatureAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_wide', 'is_published')
    list_editable = ('order', 'is_wide', 'is_published')


class TechDifferenceBenefitInline(admin.TabularInline):
    model = TechDifferenceBenefit
    extra = 1
    fields = ('text', 'order')


@admin.register(TechnologyDifference)
class TechnologyDifferenceAdmin(SortableAdminBase, admin.ModelAdmin):
    list_display = ('title', 'order', 'is_published')
    list_editable = ('order', 'is_published')
    inlines = [TechDifferenceBenefitInline]


@admin.register(TechDifferenceBenefit)
class TechDifferenceBenefitAdmin(admin.ModelAdmin):
    list_display = ('text', 'technology', 'order')
    list_editable = ('order',)


# ─── Training ─────────────────────────────────────────────────────────────────

@admin.register(TrainingKeyOutcome)
class TrainingKeyOutcomeAdmin(admin.ModelAdmin):
    list_display = ('text', 'order')
    list_editable = ('order',)


# ─── Contacts ─────────────────────────────────────────────────────────────────

@admin.register(ContactPhone)
class ContactPhoneAdmin(admin.ModelAdmin):
    list_display = ('label', 'phone', 'order', 'is_published')
    list_editable = ('order', 'is_published')


@admin.register(ContactEmail)
class ContactEmailAdmin(admin.ModelAdmin):
    list_display = ('label', 'email', 'order', 'is_published')
    list_editable = ('order', 'is_published')
