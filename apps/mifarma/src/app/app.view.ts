export const MIFARMA_APP_TEMPLATE = `
  <main class="brand-shell brand-shell--mifarma">
    <h1>MIFARMA</h1>
    <fp-checkout>
      @if (features.newCheckoutFlow) {
        <mf-new-checkout-flow />
      }
      @if (features.walletBenefitCheckout) {
        <mf-wallet-benefit-checkout />
      }
    </fp-checkout>
  </main>
`;
