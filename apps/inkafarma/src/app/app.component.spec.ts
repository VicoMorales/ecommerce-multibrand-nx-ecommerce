import { DEFAULT_BRAND_FEATURES } from '@demo/brand-config/model';
import { INKAFARMA_APP_TEMPLATE } from './app.view';

describe('inkafarma app', () => {
  it('uses the previous checkout behavior by default', () => {
    expect(DEFAULT_BRAND_FEATURES.newCheckoutFlow).toBe(false);
    expect(INKAFARMA_APP_TEMPLATE).toContain('INKAFARMA');
    expect(INKAFARMA_APP_TEMPLATE).toContain('<fp-checkout />');
    expect(INKAFARMA_APP_TEMPLATE).not.toContain('mf-new-checkout-flow');
  });
});
