import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckoutExtensionDirective } from '@fp/widgets-angular';

@Component({
  selector: 'mf-new-checkout-flow',
  standalone: true,
  hostDirectives: [CheckoutExtensionDirective],
  template: `
    <div class="mf-new-checkout-flow">
      <p>Nuevo flujo checkout habilitado</p>
      <button type="button">Continuar con nuevo flujo</button>
    </div>
  `,
  styles: [
    `
      .mf-new-checkout-flow {
        display: grid;
        gap: 10px;
      }

      p {
        margin: 0;
        font-weight: 700;
        color: #006b44;
      }

      button {
        width: fit-content;
        border: 0;
        border-radius: 6px;
        padding: 10px 14px;
        background: #00995d;
        color: white;
        cursor: pointer;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MifarmaNewCheckoutFlowComponent {}

