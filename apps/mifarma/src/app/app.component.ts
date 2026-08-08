import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectBrandFeatures } from '@demo/brand-config';
import { MifarmaNewCheckoutFlowComponent } from '@demo/mifarma/new-checkout-flow';
import { MifarmaWalletBenefitCheckoutComponent } from '@demo/mifarma/wallet-benefit-checkout';
import { CheckoutComponent } from '@fp/widgets-angular';
import { MIFARMA_APP_TEMPLATE } from './app.view';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CheckoutComponent,
    MifarmaNewCheckoutFlowComponent,
    MifarmaWalletBenefitCheckoutComponent,
  ],
  template: MIFARMA_APP_TEMPLATE,
  styles: [
    `
      .brand-shell {
        display: grid;
        gap: 24px;
        max-width: 720px;
        margin: 48px auto;
        padding: 24px;
      }

      h1 {
        margin: 0;
        color: #00995d;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  protected readonly features = injectBrandFeatures();
}
