export interface SiteConfig {
  site_name: string;
  wa_number: string;
  address?: string;
  business_hours?: string;
  isPaid: boolean;
  value_props: string[];
}

export interface Treatment {
  slug: string;
  category: string;
  title: string;
  summary: string;
  price_from: number;
  duration: string;
  detail: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface BeforeAfterEntry {
  slug: string;
  concern: string;
  note: string;
  before: string;
  after: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface WhyBenefit {
  title: string;
  body: string;
}
