import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckoutComponent } from '@fp/widgets-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CheckoutComponent],
  template: `
    <main class="brand-shell brand-shell--max">
      <h1>MAX</h1>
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
        color: #d74315;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}

