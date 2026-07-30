export type CategoryId = 
  | 'restaurants'
  | 'medical'
  | 'real-estate'
  | 'automotive'
  | 'ecommerce'
  | 'fitness'
  | 'beauty'
  | 'services';

export interface Category {
  id: CategoryId;
  titleAr: string;
  titleFr: string;
  iconName: string;
  count: number;
  descriptionAr: string;
  popularFeatures: string[];
}

export interface ModelSection {
  id: string;
  titleAr: string;
  subtitleAr?: string;
  type: 'hero' | 'services' | 'menu' | 'properties' | 'vehicles' | 'products' | 'testimonials' | 'contact' | 'booking';
  items?: Array<{
    title: string;
    desc: string;
    price?: string;
    image?: string;
    badge?: string;
  }>;
}

export interface WebsiteModel {
  id: string;
  categoryId: CategoryId;
  nameAr: string;
  nameFr: string;
  taglineAr: string;
  descriptionAr: string;
  rating: number;
  reviewsCount: number;
  thumbnail: string;
  desktopPreviewImage: string;
  mobilePreviewImage: string;
  badge?: string;
  features: string[];
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
  };
  demoContent: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    sections: ModelSection[];
    phoneNumber: string;
    addressAr: string;
  };
  estimatedDeliveryDays: number;
  priceMAD: number;
  layoutVariant?: 
    | 'dark-luxury' 
    | 'classic-bistro' 
    | 'warm-brasserie' 
    | 'delivery-fastfood' 
    | 'vertical-sidebar' 
    | 'medical-portal' 
    | 'realestate-modern' 
    | 'ecommerce-express' 
    | 'standard';
}

export interface FilterState {
  categoryId: CategoryId | 'all';
  searchQuery: string;
  featureFilter: string;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'rating';
}

export interface CustomizationOption {
  id: string;
  nameAr: string;
  descriptionAr: string;
  priceMAD: number;
  recommended?: boolean;
}

export interface AIRecommendationRequest {
  businessDescription: string;
  targetAudience?: string;
  desiredFeatures?: string[];
  budgetRange?: string;
  language?: string;
}

export interface AIRecommendationResponse {
  recommendedModelIds: string[];
  explanationAr: string;
  suggestedHeroHeadline: string;
  suggestedTagline: string;
  keyFeaturesTips: string[];
}
