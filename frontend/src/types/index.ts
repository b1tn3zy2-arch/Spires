export interface SiteContent {
  key: string;
  title: string;
  content: string;
  image: string | null;
  updated_at: string;
}

export interface TechnologyStep {
  id: number;
  technology: number;
  title: string;
  description: string;
  order: number;
}

export interface Technology {
  id: number;
  title: string;
  short_description: string;
  description: string;
  benefits: string;
  video_url: string;
  video_url_2: string;
  video_url_3: string;
  image: string;
  image_2: string;
  image_3: string;
  stages_image: string;
  order: number;
  is_published: boolean;
  steps?: TechnologyStep[];
}

export interface Solution {
  id: number;
  title: string;
  description: string;
  full_description: string;
  benefits: string;
  image: string;
  economy_image: string;
  gallery_image: string;
  advantages_image: string;
  economy_title: string;
  economy_description: string;
  advantages_title: string;
  suitable_title: string;
  slug: string;
  is_published: boolean;
  advantages?: SolutionAdvantage[];
}

export interface SolutionAdvantage {
  id: number;
  solution: number;
  title: string;
  description: string;
  order: number;
}

export interface MaterialCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  order: number;
  material_count: number;
}

export interface Material {
  id: number;
  category: number;
  category_name: string;
  category_slug: string;
  category_image: string;
  name: string;
  description: string;
  specifications: Record<string, string>;
  image: string;
  price: number | null;
  article_number: string;
  in_stock: boolean;
  applications: string;
  slug: string;
  is_published: boolean;
}

export interface Training {
  id: number;
  title: string;
  description: string;
  full_content: string;
  image: string;
  duration: string;
  slug: string;
  is_published: boolean;
}

export interface Case {
  id: number;
  title: string;
  client: string;
  description: string;
  full_description: string;
  challenge: string;
  solution: string;
  results: string;
  image: string;
  slug: string;
  year: number;
  is_published: boolean;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  slug: string;
  published_at: string;
  is_published: boolean;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface Review {
  id: number;
  author_name: string;
  author_position: string;
  author_company: string;
  text: string;
  rating: number;
  date: string;
  image: string | null;
  is_published: boolean;
  show_on_home: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  order: number;
  is_active: boolean;
}

export interface Distributor {
  id: number;
  name: string;
  city: string;
  phone: string;
  email: string;
  logo: string | null;
}

export interface OperatingCondition {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface Compatibility {
  id: number;
  diameter: string;
  description: string;
  image: string;
  order: number;
}

export interface ComparisonRow {
  id: number;
  criterion: string;
  traditional_method: string;
  spires_method: string;
  order: number;
}

export interface Certificate {
  id: number;
  title: string;
  image: string;
  order: number;
}

export interface SiteSettings {
  site_name: string;
  logo: string | null;
  favicon: string | null;
  phone: string;
  email: string;
  address: string;
  google_url: string;
  telegram_url: string;
  whatsapp_url: string;
  copyright_text: string;
  hero_image: string | null;
  hero_title: string;
  hero_subtitle: string;
  hero_button_text: string;
  hero_button_link: string;
  tech_block_title: string;
  tech_block_description: string;
  tech_block_video_url: string;
  tech_block_button_text: string;
  tech_block_image: string | null;
  about_image: string | null;
  about_title: string;
  about_text: string;
  solutions_promo_text: string;
  contacts_address: string;
  contacts_phone: string;
  contacts_email: string;
  contacts_working_hours: string;
  map_embed_url: string;
  meta_title: string;
  meta_description: string;
  under_construction_heading: string;
  under_construction_text: string;
  uc_contact_name: string;
  uc_contact_role: string;
  uc_contact_phone_1: string;
  uc_contact_phone_2: string;
  uc_contact_email_1: string;
  uc_contact_email_2: string;
  feedback_modal_title: string;
  feedback_modal_text: string;
  feedback_modal_image: string | null;
  not_found_title: string;
  not_found_text: string;
  not_found_button_text: string;
  not_found_back_text: string;
  developed_by_text: string;
  footer_processing_text: string;
  footer_agreement_text: string;
  footer_privacy_text: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface DifferenceFeature {
  id: number;
  title: string;
  description: string;
  order: number;
  is_wide: boolean;
}

export interface TechDiffBenefit {
  id: number;
  technology: number;
  text: string;
  order: number;
}

export interface TechnologyDifference {
  id: number;
  title: string;
  label: string;
  description: string;
  image: string;
  order: number;
  benefits?: TechDiffBenefit[];
}

export interface TrainingKeyOutcome {
  id: number;
  text: string;
  order: number;
}

export interface ContactPhone {
  id: number;
  label: string;
  phone: string;
  order: number;
}

export interface ContactEmail {
  id: number;
  label: string;
  email: string;
  order: number;
}

export interface CaseImage {
  id: number;
  case: number;
  image: string;
  title: string;
  order: number;
}

export interface CaseResultComparison {
  id: number;
  case: number;
  criterion: string;
  traditional_value: string;
  spires_value: string;
  order: number;
}
