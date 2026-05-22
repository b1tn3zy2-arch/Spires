from rest_framework import viewsets, generics, pagination
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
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
from .serializers import (
    SiteSettingsSerializer, SiteContentSerializer,
    AdvantageSerializer, CompanyStatSerializer,
    TechnologySerializer, TechnologyStepSerializer,
    OperatingConditionSerializer, CompatibilitySerializer,
    CertificateSerializer, ComparisonRowSerializer,
    SolutionSerializer, SolutionAdvantageSerializer,
    MaterialCategorySerializer, MaterialListSerializer,
    MaterialDetailSerializer,
    TrainingListSerializer, TrainingDetailSerializer,
    TrainingFormatSerializer, TrainingBenefitSerializer,
    TrainingSupportSerializer,
    CaseListSerializer, CaseDetailSerializer,
    ArticleListSerializer, ArticleDetailSerializer,
    ContactMessageSerializer, ReviewSerializer,
    FAQSerializer, DistributorSerializer,
    DifferenceFeatureSerializer, TechnologyDifferenceSerializer, TechDifferenceBenefitSerializer,
    TrainingKeyOutcomeSerializer, ContactPhoneSerializer, ContactEmailSerializer,
    CaseImageSerializer, CaseResultComparisonSerializer,
    PrivacyPolicySerializer,
)


class StandardPagination(pagination.PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'


class MaterialPagination(pagination.PageNumberPagination):
    page_size = 6
    page_size_query_param = 'page_size'


class CasePagination(pagination.PageNumberPagination):
    page_size = 9
    page_size_query_param = 'page_size'


# ─── Site Settings ────────────────────────────────────────────────────────────

class SiteSettingsView(generics.RetrieveUpdateAPIView):
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer

    def get_object(self):
        return SiteSettings.load()

    def perform_update(self, serializer):
        serializer.save(pk=1)


# ─── Site Content ─────────────────────────────────────────────────────────────

class SiteContentDetailView(generics.RetrieveAPIView):
    queryset = SiteContent.objects.all()
    serializer_class = SiteContentSerializer
    lookup_field = 'key'


# ─── Home ─────────────────────────────────────────────────────────────────────

class AdvantageViewSet(viewsets.ModelViewSet):
    queryset = Advantage.objects.filter(is_published=True)
    serializer_class = AdvantageSerializer
    pagination_class = None


class CompanyStatViewSet(viewsets.ModelViewSet):
    queryset = CompanyStat.objects.all()
    serializer_class = CompanyStatSerializer
    pagination_class = None


# ─── Technology ───────────────────────────────────────────────────────────────

class TechnologyViewSet(viewsets.ModelViewSet):
    queryset = Technology.objects.filter(is_published=True)
    serializer_class = TechnologySerializer
    pagination_class = None


class TechnologyStepViewSet(viewsets.ModelViewSet):
    queryset = TechnologyStep.objects.all()
    serializer_class = TechnologyStepSerializer
    pagination_class = None


class OperatingConditionViewSet(viewsets.ModelViewSet):
    queryset = OperatingCondition.objects.all()
    serializer_class = OperatingConditionSerializer
    pagination_class = None


class CompatibilityViewSet(viewsets.ModelViewSet):
    queryset = Compatibility.objects.all()
    serializer_class = CompatibilitySerializer
    pagination_class = None


class CertificateViewSet(viewsets.ModelViewSet):
    queryset = Certificate.objects.all()
    serializer_class = CertificateSerializer
    pagination_class = None


class ComparisonRowViewSet(viewsets.ModelViewSet):
    queryset = ComparisonRow.objects.all()
    serializer_class = ComparisonRowSerializer
    pagination_class = None


# ─── Solutions ────────────────────────────────────────────────────────────────

class SolutionViewSet(viewsets.ModelViewSet):
    queryset = Solution.objects.filter(is_published=True)
    serializer_class = SolutionSerializer
    lookup_field = 'slug'
    pagination_class = None


class SolutionAdvantageViewSet(viewsets.ModelViewSet):
    queryset = SolutionAdvantage.objects.all()
    serializer_class = SolutionAdvantageSerializer
    pagination_class = None


# ─── Materials ────────────────────────────────────────────────────────────────

class MaterialCategoryViewSet(viewsets.ModelViewSet):
    queryset = MaterialCategory.objects.all()
    serializer_class = MaterialCategorySerializer
    pagination_class = None


class MaterialViewSet(viewsets.ModelViewSet):
    queryset = Material.objects.filter(is_published=True)
    serializer_class = MaterialListSerializer
    lookup_field = 'slug'
    pagination_class = MaterialPagination

    def get_queryset(self):
        qs = super().get_queryset()
        category_slug = self.request.query_params.get('category')
        if category_slug:
            qs = qs.filter(category__slug=category_slug)
        return qs

    def retrieve(self, request, *args, **kwargs):
        self.serializer_class = MaterialDetailSerializer
        return super().retrieve(request, *args, **kwargs)


# ─── Training ─────────────────────────────────────────────────────────────────

class TrainingViewSet(viewsets.ModelViewSet):
    queryset = Training.objects.filter(is_published=True)
    serializer_class = TrainingListSerializer
    lookup_field = 'slug'
    pagination_class = None

    def retrieve(self, request, *args, **kwargs):
        self.serializer_class = TrainingDetailSerializer
        return super().retrieve(request, *args, **kwargs)


class TrainingFormatViewSet(viewsets.ModelViewSet):
    queryset = TrainingFormat.objects.all()
    serializer_class = TrainingFormatSerializer
    pagination_class = None


class TrainingBenefitViewSet(viewsets.ModelViewSet):
    queryset = TrainingBenefit.objects.all()
    serializer_class = TrainingBenefitSerializer
    pagination_class = None


class TrainingSupportViewSet(viewsets.ModelViewSet):
    queryset = TrainingSupport.objects.all()
    serializer_class = TrainingSupportSerializer
    pagination_class = None


# ─── Cases ────────────────────────────────────────────────────────────────────

class CaseViewSet(viewsets.ModelViewSet):
    queryset = Case.objects.filter(is_published=True)
    serializer_class = CaseListSerializer
    lookup_field = 'slug'
    pagination_class = CasePagination

    def get_queryset(self):
        qs = super().get_queryset()
        year = self.request.query_params.get('year')
        if year:
            qs = qs.filter(year=year)
        show_on_home = self.request.query_params.get('show_on_home')
        if show_on_home:
            qs = qs.filter(show_on_home=True)
        return qs

    def retrieve(self, request, *args, **kwargs):
        self.serializer_class = CaseDetailSerializer
        return super().retrieve(request, *args, **kwargs)


# ─── Articles ─────────────────────────────────────────────────────────────────

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.filter(is_published=True)
    serializer_class = ArticleListSerializer
    lookup_field = 'slug'
    pagination_class = StandardPagination

    def retrieve(self, request, *args, **kwargs):
        self.serializer_class = ArticleDetailSerializer
        return super().retrieve(request, *args, **kwargs)


# ─── Reviews ──────────────────────────────────────────────────────────────────

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.filter(is_published=True)
    serializer_class = ReviewSerializer
    pagination_class = None

    def get_queryset(self):
        qs = super().get_queryset()
        show_on_home = self.request.query_params.get('show_on_home')
        if show_on_home:
            qs = qs.filter(show_on_home=True)
        return qs


# ─── FAQ ──────────────────────────────────────────────────────────────────────

class FAQViewSet(viewsets.ModelViewSet):
    queryset = FAQ.objects.filter(is_active=True)
    serializer_class = FAQSerializer
    pagination_class = None


# ─── Distributors ─────────────────────────────────────────────────────────────

class DistributorViewSet(viewsets.ModelViewSet):
    queryset = Distributor.objects.all()
    serializer_class = DistributorSerializer
    pagination_class = None


# ─── Differences ───────────────────────────────────────────────────────────────

class DifferenceFeatureViewSet(viewsets.ModelViewSet):
    queryset = DifferenceFeature.objects.filter(is_published=True)
    serializer_class = DifferenceFeatureSerializer
    pagination_class = None


class TechnologyDifferenceViewSet(viewsets.ModelViewSet):
    queryset = TechnologyDifference.objects.filter(is_published=True)
    serializer_class = TechnologyDifferenceSerializer
    pagination_class = None


# ─── Training ─────────────────────────────────────────────────────────────────

class TrainingKeyOutcomeViewSet(viewsets.ModelViewSet):
    queryset = TrainingKeyOutcome.objects.all()
    serializer_class = TrainingKeyOutcomeSerializer
    pagination_class = None


# ─── Contacts ─────────────────────────────────────────────────────────────────

class ContactPhoneViewSet(viewsets.ModelViewSet):
    queryset = ContactPhone.objects.filter(is_published=True)
    serializer_class = ContactPhoneSerializer
    pagination_class = None


class ContactEmailViewSet(viewsets.ModelViewSet):
    queryset = ContactEmail.objects.filter(is_published=True)
    serializer_class = ContactEmailSerializer
    pagination_class = None


class PrivacyPolicyView(generics.RetrieveAPIView):
    queryset = PrivacyPolicy.objects.all()
    serializer_class = PrivacyPolicySerializer

    def get_object(self):
        obj, _ = PrivacyPolicy.objects.get_or_create(pk=1, defaults={'title': 'Privacy policy'})
        return obj


# ─── Contact Form ─────────────────────────────────────────────────────────────

@api_view(['POST'])
@permission_classes([AllowAny])
def contact_create(request):
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'detail': 'Message sent'}, status=201)
    return Response(serializer.errors, status=400)
