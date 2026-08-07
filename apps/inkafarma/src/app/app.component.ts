import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckoutComponent } from '@fp/widgets-angular';
import { INKAFARMA_APP_TEMPLATE } from './app.view';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CheckoutComponent],
  template: INKAFARMA_APP_TEMPLATE,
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
        color: #005bbb;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
