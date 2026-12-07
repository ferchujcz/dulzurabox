export interface Category {
  id: string;
  name: string;
  slug: string;
  order_index: number;
  created_at?: string;
}

export interface Product {
  id: string;
  category_id: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  is_active: boolean;
  is_featured?: boolean;
  badge?: string;
  price_label?: string;
  order_index: number;
  created_at?: string;
  category?: Category;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteSettings {
  brand_name: string;
  announcement_text: string;
  announcement_subtext: string;
  location_badge: string;
  hero_badge: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_primary: string;
  hero_cta_whatsapp: string;
  hero_image_main: string;
  hero_image_main_label: string;
  hero_image_top: string;
  hero_image_top_label: string;
  hero_image_bottom: string;
  hero_image_bottom_label: string;
  custom_banner_badge: string;
  custom_banner_title: string;
  custom_banner_description: string;
  custom_banner_cta: string;
  whatsapp_number: string;
  instagram_handle: string;
  footer_description: string;
  faqs: FaqItem[];
}
