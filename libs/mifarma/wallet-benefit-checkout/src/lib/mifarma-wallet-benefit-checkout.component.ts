import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckoutExtensionDirective } from '@fp/widgets-angular';

@Component({
  selector: 'mf-wallet-benefit-checkout',
  standalone: true,
  hostDirectives: [CheckoutExtensionDirective],
  template: `
    <aside class="mf-wallet-benefit-checkout" aria-label="Beneficio Mifarma">
      <strong>Beneficio Mifarma</strong>
      <span>Gana S/ 5 en monedero con esta compra</span>
      <button type="button">Usar beneficio</button>
    </aside>
  `,
  styles: [
    `
      .mf-wallet-benefit-checkout {
        display: grid;
        gap: 8px;
        border-left: 4px solid #00995d;
        padding: 12px 14px;
        background: #eefaf4;
      }

      strong {
        color: #006b44;
      }

      span {
        color: #202124;
      }

      button {
        width: fit-content;
        border: 1px solid #00995d;
        border-radius: 6px;
        padding: 8px 12px;
        background: white;
        color: #006b44;
        cursor: pointer;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MifarmaWalletBenefitCheckoutComponent {}

