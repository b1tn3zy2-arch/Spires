from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'technology', views.TechnologyViewSet)
router.register(r'technology-steps', views.TechnologyStepViewSet)
router.register(r'operating-conditions', views.OperatingConditionViewSet)
router.register(r'compatibilities', views.CompatibilityViewSet)
router.register(r'certificates', views.CertificateViewSet)
router.register(r'comparison-rows', views.ComparisonRowViewSet)
router.register(r'solutions', views.SolutionViewSet)
router.register(r'solution-advantages', views.SolutionAdvantageViewSet)
router.register(r'material-categories', views.MaterialCategoryViewSet)
router.register(r'materials', views.MaterialViewSet)
router.register(r'training', views.TrainingViewSet)
router.register(r'training-formats', views.TrainingFormatViewSet)
router.register(r'training-benefits', views.TrainingBenefitViewSet)
router.register(r'training-support', views.TrainingSupportViewSet)
router.register(r'cases', views.CaseViewSet)
router.register(r'articles', views.ArticleViewSet)
router.register(r'reviews', views.ReviewViewSet)
router.register(r'faq', views.FAQViewSet)
router.register(r'distributors', views.DistributorViewSet)
router.register(r'advantages', views.AdvantageViewSet)
router.register(r'company-stats', views.CompanyStatViewSet)
router.register(r'difference-features', views.DifferenceFeatureViewSet)
router.register(r'technology-differences', views.TechnologyDifferenceViewSet)
router.register(r'training-key-outcomes', views.TrainingKeyOutcomeViewSet)
router.register(r'contact-phones', views.ContactPhoneViewSet)
router.register(r'contact-emails', views.ContactEmailViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('site-settings/', views.SiteSettingsView.as_view(), name='site-settings'),
    path('privacy-policy/', views.PrivacyPolicyView.as_view(), name='privacy-policy'),
    path('site-content/<slug:key>/', views.SiteContentDetailView.as_view(), name='site-content-detail'),
    path('contact/', views.contact_create, name='contact-create'),
]
