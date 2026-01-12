
export type Language = 'pt' | 'en' | 'es' | 'fr';

export interface BrandEthos {
  manifesto: string;
  mission: string;
  values: string[];
}

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
}
