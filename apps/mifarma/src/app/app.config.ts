import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideBrandFeatures } from '@demo/brand-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideBrandFeatures({
      newCheckoutFlow: true,
      walletBenefitCheckout: true,
    }),
  ],
};
