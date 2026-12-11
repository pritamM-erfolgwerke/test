export const routes = ['index', 'about', 'products', 'solutions', 'members', 'contact', 'privacy', 'terms'] as const;
export type PageKey = typeof routes[number];

export interface Media {
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
  mime?: string | null;
  name?: string | null;
}
export interface ContentField {
  key: string;
  copyText?: string | null;
  destination?: string | null;
  altText?: string | null;
  hint?: string | null;
  media?: Media | null;
}
export interface Section {
  key: string;
  visible: boolean;
  fields: ContentField[];
}
export interface MenuLink { label: string; destination: string; visible: boolean }
export interface FormCopy {
  tabs: Record<string, string>;
  labels: Record<string, { label: string; options: string[] }>;
  messages: Record<string, string>;
  consent: string;
  submit: string;
  invalid: string;
  error: string;
  successTitle: string;
  successMessage: string;
  reset: string;
}
export interface Settings {
  siteName: string;
  headerLogo?: Media | null;
  favicon?: Media | null;
  shareImage?: Media | null;
  navigation: MenuLink[];
  actions: MenuLink[];
  mobileAction?: MenuLink | null;
  footer?: Section | null;
  requestForm: FormCopy;
  newsletterSuccess?: string;
  newsletterError?: string;
}
export interface CatalogueEntry {
  name: string;
  slug: string;
  description?: string | null;
  image?: Media | null;
}
export interface Product extends CatalogueEntry {
  details?: string | null;
  priceLabel?: string | null;
  area?: string | null;
  areaLabel?: string | null;
  ctaLabel?: string | null;
  category?: { name: string; slug: string } | null;
  member?: { name: string; slug: string; visible: boolean } | null;
  gallery: Media[];
  downloads: Media[];
}
export interface Member extends CatalogueEntry {
  organizationType?: string | null;
  typeKey?: string | null;
  region?: string | null;
  location?: string | null;
  areaNames?: string | null;
  areaKeys?: string | null;
  expertise?: string | null;
  initials?: string | null;
  website?: string | null;
}
export interface Solution extends CatalogueEntry {
  area: string;
  areaLabel: string;
  ctaLabel?: string | null;
  ctaDestination?: string | null;
}
export interface PageContent {
  page: { title: string; locale: 'en' | 'de'; description?: string | null; shareImage?: Media | null; sections: Section[] } | null;
  products: Product[];
  members: Member[];
  solutions: Solution[];
}
