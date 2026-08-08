export interface BrandFeatures {
  newCheckoutFlow: boolean;
  walletBenefitCheckout: boolean;
}

export const DEFAULT_BRAND_FEATURES: BrandFeatures = {
  newCheckoutFlow: false,
  walletBenefitCheckout: false,
};

export function mergeBrandFeatures(features: Partial<BrandFeatures>): BrandFeatures {
  return {
    ...DEFAULT_BRAND_FEATURES,
    ...features,
  };
}
