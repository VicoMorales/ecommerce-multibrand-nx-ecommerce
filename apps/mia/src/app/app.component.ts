import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckoutComponent } from '@fp/widgets-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CheckoutComponent],
  template: `
    <main class="brand-shell brand-shell--mia">
      <h1>MIA</h1>
      <fp-checkout />
    </main>
  `,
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
        color: #9b2fb5;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}

