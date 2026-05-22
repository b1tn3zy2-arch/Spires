import apiClient from './client';
import type {
  SiteContent, SiteSettings, Technology, Solution,
  MaterialCategory, Material, Training, Case, Article,
  Review, FAQ, Distributor, ContactMessage, PaginatedResponse,
  OperatingCondition, Compatibility, ComparisonRow, Certificate,
  DifferenceFeature, TechnologyDifference,
  TrainingKeyOutcome, ContactPhone, ContactEmail,
} from '../types';

export const getSiteSettings = () =>
  apiClient.get<SiteSettings>('/site-settings/').then(r => r.data);

export const getSiteContent = (key: string) =>
  apiClient.get<SiteContent>(`/site-content/${key}/`).then(r => r.data);

export const getTechnologies = () =>
  apiClient.get<Technology[]>('/technology/').then(r => r.data);

export const getSolutions = () =>
  apiClient.get<Solution[]>('/solutions/').then(r => r.data);

export const getSolution = (slug: string) =>
  apiClient.get<Solution>(`/solutions/${slug}/`).then(r => r.data);

export const getMaterialCategories = () =>
  apiClient.get<MaterialCategory[]>('/material-categories/').then(r => r.data);

export const getMaterials = (categorySlug?: string) => {
  const params = categorySlug ? { category: categorySlug } : {};
  return apiClient.get<PaginatedResponse<Material>>('/materials/', { params }).then(r => r.data);
};

export const getMaterial = (slug: string) =>
  apiClient.get<Material>(`/materials/${slug}/`).then(r => r.data);

export const getTrainingList = () =>
  apiClient.get<Training[]>('/training/').then(r => r.data);

export const getTraining = (slug: string) =>
  apiClient.get<Training>(`/training/${slug}/`).then(r => r.data);

export const getCases = (page?: number) => {
  const params = page ? { page } : {};
  return apiClient.get<PaginatedResponse<Case>>('/cases/', { params }).then(r => r.data);
};

export const getCase = (slug: string) =>
  apiClient.get<Case>(`/cases/${slug}/`).then(r => r.data);

export const getArticles = (page?: number) => {
  const params = page ? { page } : {};
  return apiClient.get<PaginatedResponse<Article>>('/articles/', { params }).then(r => r.data);
};

export const getArticle = (slug: string) =>
  apiClient.get<Article>(`/articles/${slug}/`).then(r => r.data);

export const getReviews = () =>
  apiClient.get<Review[]>('/reviews/').then(r => r.data);

export const getFAQ = () =>
  apiClient.get<FAQ[]>('/faq/').then(r => r.data);

export const getDistributors = () =>
  apiClient.get<Distributor[]>('/distributors/').then(r => r.data);

export const getCertificates = () =>
  apiClient.get<Certificate[]>('/certificates/').then(r => r.data);

export const getOperatingConditions = () =>
  apiClient.get<OperatingCondition[]>('/operating-conditions/').then(r => r.data);

export const getCompatibilities = () =>
  apiClient.get<Compatibility[]>('/compatibilities/').then(r => r.data);

export const getComparisonRows = () =>
  apiClient.get<ComparisonRow[]>('/comparison-rows/').then(r => r.data);

export const getDifferenceFeatures = () =>
  apiClient.get<DifferenceFeature[]>('/difference-features/').then(r => r.data);

export const getTechnologyDifferences = () =>
  apiClient.get<TechnologyDifference[]>('/technology-differences/').then(r => r.data);

export const getTrainingKeyOutcomes = () =>
  apiClient.get<TrainingKeyOutcome[]>('/training-key-outcomes/').then(r => r.data);

export const getContactPhones = () =>
  apiClient.get<ContactPhone[]>('/contact-phones/').then(r => r.data);

export const getContactEmails = () =>
  apiClient.get<ContactEmail[]>('/contact-emails/').then(r => r.data);

export const getPrivacyPolicy = () =>
  apiClient.get<{ title: string; content: string; updated_at: string }>('/privacy-policy/').then(r => r.data);

export const submitContact = (data: ContactMessage) =>
  apiClient.post('/contact/', data).then(r => r.data);
