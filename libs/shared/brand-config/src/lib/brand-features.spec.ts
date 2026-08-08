import {
  DEFAULT_BRAND_FEATURES,
  mergeBrandFeatures,
} from './brand-features.model';

describe('brand features', () => {
  it('disables the new checkout flow by default', () => {
    expect(DEFAULT_BRAND_FEATURES).toEqual({
      newCheckoutFlow: false,
      walletBenefitCheckout: false,
    });
  });

  it('merges explicit brand overrides with the default features', () => {
    expect(mergeBrandFeatures({ newCheckoutFlow: true })).toEqual({
      newCheckoutFlow: true,
      walletBenefitCheckout: false,
    });

    expect(mergeBrandFeatures({ walletBenefitCheckout: true })).toEqual({
      newCheckoutFlow: false,
      walletBenefitCheckout: true,
    });
  });
});
