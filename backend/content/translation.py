from modeltranslation.translator import register, TranslationOptions
from .models import (
    Advantage, CompanyStat,
    Technology, TechnologyStep, OperatingCondition, Compatibility,
    Certificate, ComparisonRow,
    Solution, SolutionAdvantage,
    MaterialCategory, Material,
    Training, TrainingFormat, TrainingBenefit, TrainingSupport, TrainingKeyOutcome,
    Case, CaseImage, CaseResultComparison,
    Article, Review, FAQ, Distributor,
    SiteContent, ContactMessage,
    DifferenceFeature, TechnologyDifference, TechDifferenceBenefit,
    ContactPhone, ContactEmail,
    PrivacyPolicy,
)


@register(Advantage)
class AdvantageTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(CompanyStat)
class CompanyStatTranslation(TranslationOptions):
    fields = ('value', 'label')


@register(Technology)
class TechnologyTranslation(TranslationOptions):
    fields = ('title', 'short_description', 'description', 'benefits')


@register(TechnologyStep)
class TechnologyStepTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(OperatingCondition)
class OperatingConditionTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(Compatibility)
class CompatibilityTranslation(TranslationOptions):
    fields = ('description',)


@register(Certificate)
class CertificateTranslation(TranslationOptions):
    fields = ('title',)


@register(ComparisonRow)
class ComparisonRowTranslation(TranslationOptions):
    fields = ('criterion', 'traditional_method', 'spires_method')


@register(Solution)
class SolutionTranslation(TranslationOptions):
    fields = ('title', 'description', 'full_description', 'benefits', 'economy_title', 'economy_description', 'advantages_title', 'suitable_title')


@register(SolutionAdvantage)
class SolutionAdvantageTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(MaterialCategory)
class MaterialCategoryTranslation(TranslationOptions):
    fields = ('name', 'description')


@register(Material)
class MaterialTranslation(TranslationOptions):
    fields = ('name', 'description', 'applications')


@register(Training)
class TrainingTranslation(TranslationOptions):
    fields = ('title', 'description', 'full_content', 'hero_button_text')


@register(TrainingFormat)
class TrainingFormatTranslation(TranslationOptions):
    fields = ('title', 'description', 'audience')


@register(TrainingBenefit)
class TrainingBenefitTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(TrainingSupport)
class TrainingSupportTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(TrainingKeyOutcome)
class TrainingKeyOutcomeTranslation(TranslationOptions):
    fields = ('text',)


@register(Case)
class CaseTranslation(TranslationOptions):
    fields = ('title', 'client', 'description', 'full_description', 'challenge', 'solution', 'results')


@register(Article)
class ArticleTranslation(TranslationOptions):
    fields = ('title', 'content', 'excerpt')


@register(Review)
class ReviewTranslation(TranslationOptions):
    fields = ('author_name', 'author_position', 'author_company', 'text')


@register(FAQ)
class FAQTranslation(TranslationOptions):
    fields = ('question', 'answer')


@register(Distributor)
class DistributorTranslation(TranslationOptions):
    fields = ('name', 'city')


@register(SiteContent)
class SiteContentTranslation(TranslationOptions):
    fields = ('title', 'content')


@register(DifferenceFeature)
class DifferenceFeatureTranslation(TranslationOptions):
    fields = ('title', 'description')


@register(TechnologyDifference)
class TechnologyDifferenceTranslation(TranslationOptions):
    fields = ('title', 'label', 'description')


@register(TechDifferenceBenefit)
class TechDifferenceBenefitTranslation(TranslationOptions):
    fields = ('text',)


@register(ContactPhone)
class ContactPhoneTranslation(TranslationOptions):
    fields = ('label',)


@register(ContactEmail)
class ContactEmailTranslation(TranslationOptions):
    fields = ('label',)


@register(PrivacyPolicy)
class PrivacyPolicyTranslation(TranslationOptions):
    fields = ('title', 'content')
