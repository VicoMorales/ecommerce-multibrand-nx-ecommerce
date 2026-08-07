export interface BrandFeatures {
  newCheckoutFlow: boolean;
}

export const DEFAULT_BRAND_FEATURES: BrandFeatures = {
  newCheckoutFlow: false,
};

export function mergeBrandFeatures(features: Partial<BrandFeatures>): BrandFeatures {
  return {
    ...DEFAULT_BRAND_FEATURES,
    ...features,
  };
}

