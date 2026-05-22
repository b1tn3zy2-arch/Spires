from rest_framework import serializers
from ..models import (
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


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = '__all__'


class SiteContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteContent
        fields = '__all__'


class AdvantageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Advantage
        fields = '__all__'


class CompanyStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyStat
        fields = '__all__'


class TechnologyStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = TechnologyStep
        fields = '__all__'


class OperatingConditionSerializer(serializers.ModelSerializer):
    class Meta:
        model = OperatingCondition
        fields = '__all__'


class CompatibilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Compatibility
        fields = '__all__'


class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        fields = '__all__'


class ComparisonRowSerializer(serializers.ModelSerializer):
    class Meta:
        model = ComparisonRow
        fields = '__all__'


class TechnologySerializer(serializers.ModelSerializer):
    steps = TechnologyStepSerializer(many=True, read_only=True)

    class Meta:
        model = Technology
        fields = '__all__'


class SolutionAdvantageSerializer(serializers.ModelSerializer):
    class Meta:
        model = SolutionAdvantage
        fields = '__all__'


class SolutionSerializer(serializers.ModelSerializer):
    advantages = SolutionAdvantageSerializer(many=True, read_only=True)

    class Meta:
        model = Solution
        fields = '__all__'


class MaterialCategorySerializer(serializers.ModelSerializer):
    material_count = serializers.SerializerMethodField()

    class Meta:
        model = MaterialCategory
        fields = ['id', 'name', 'slug', 'description', 'order', 'material_count']

    def get_material_count(self, obj):
        return obj.materials.filter(is_published=True).count()


class MaterialListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_image = serializers.ImageField(source='category.image', read_only=True)

    class Meta:
        model = Material
        fields = ['id', 'name', 'description', 'image', 'price', 'article_number', 'in_stock', 'slug', 'category_name', 'category_slug', 'category_image']


class MaterialDetailSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    category_image = serializers.ImageField(source='category.image', read_only=True)

    class Meta:
        model = Material
        fields = '__all__'


class TrainingFormatSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingFormat
        fields = '__all__'


class TrainingBenefitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingBenefit
        fields = '__all__'


class TrainingSupportSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingSupport
        fields = '__all__'


class TrainingListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Training
        fields = ['id', 'title', 'description', 'image', 'duration', 'slug']


class TrainingDetailSerializer(serializers.ModelSerializer):
    formats = TrainingFormatSerializer(many=True, read_only=True)

    class Meta:
        model = Training
        fields = '__all__'


class CaseListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Case
        fields = ['id', 'title', 'client', 'description', 'image', 'slug', 'year']


class CaseImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = CaseImage
        fields = '__all__'


class CaseResultComparisonSerializer(serializers.ModelSerializer):
    class Meta:
        model = CaseResultComparison
        fields = '__all__'


class CaseDetailSerializer(serializers.ModelSerializer):
    gallery = CaseImageSerializer(many=True, read_only=True)
    result_comparisons = CaseResultComparisonSerializer(many=True, read_only=True)

    class Meta:
        model = Case
        fields = '__all__'


class ArticleListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ['id', 'title', 'excerpt', 'image', 'author', 'slug', 'published_at']


class ArticleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = '__all__'


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'message']


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = '__all__'


class DistributorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Distributor
        fields = '__all__'


class DifferenceFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = DifferenceFeature
        fields = '__all__'


class TechDifferenceBenefitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TechDifferenceBenefit
        fields = '__all__'


class TechnologyDifferenceSerializer(serializers.ModelSerializer):
    benefits = TechDifferenceBenefitSerializer(many=True, read_only=True)

    class Meta:
        model = TechnologyDifference
        fields = '__all__'


class TrainingKeyOutcomeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingKeyOutcome
        fields = '__all__'


class ContactPhoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactPhone
        fields = '__all__'


class ContactEmailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactEmail
        fields = '__all__'


class PrivacyPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = PrivacyPolicy
        fields = '__all__'
