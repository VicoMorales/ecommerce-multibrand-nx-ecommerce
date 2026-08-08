import { MIFARMA_APP_TEMPLATE } from './app.view';
import {
  DEFAULT_BRAND_FEATURES,
  mergeBrandFeatures,
} from '@demo/brand-config/model';

describe('mifarma app', () => {
  it('enables the new checkout flow by brand provider', () => {
    expect(DEFAULT_BRAND_FEATURES.newCheckoutFlow).toBe(false);
    expect(DEFAULT_BRAND_FEATURES.walletBenefitCheckout).toBe(false);
    expect(mergeBrandFeatures({
      newCheckoutFlow: true,
      walletBenefitCheckout: true,
    })).toEqual({
      newCheckoutFlow: true,
      walletBenefitCheckout: true,
    });
  });

  it('renders the Mifarma checkout extension in the template', () => {
    expect(MIFARMA_APP_TEMPLATE).toContain('MIFARMA');
    expect(MIFARMA_APP_TEMPLATE).toContain('mf-new-checkout-flow');
    expect(MIFARMA_APP_TEMPLATE).toContain('mf-wallet-benefit-checkout');
  });
});
