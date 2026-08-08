# Ecommerce Multibrand Nx Demo

Demo tecnica para explicar una arquitectura ecommerce multimarca con Nx + Angular, inspirada en la separacion real entre `fp-ecommerce-core` y `fps-expc-web-ecommerce`.

La idea central:

> No versionamos el producto por marca. Versionamos las librerias compartidas y aislamos el comportamiento mediante configuracion y composicion. Nx determina el impacto tecnico del cambio, mientras que cada aplicacion mantiene su propio ciclo de build y deployment.

## Repos

```text
ecommerce-multibrand-nx-core
  fp-design-system-vita
  fp-services
  fp-widgets-core
  fp-widgets-angular

ecommerce-multibrand-nx-ecommerce
  apps/mifarma
  apps/inkafarma
  apps/mia
  apps/max
  libs/shared/brand-config
  libs/mifarma/new-checkout-flow
  libs/mifarma/wallet-benefit-checkout
```

## Demo visual

Mifarma habilita la nueva capacidad:

```bash
npm run serve:mifarma
```

Debe mostrar:

```text
MIFARMA
Checkout
Total: S/ 100
Nuevo flujo checkout habilitado
[Continuar con nuevo flujo]
Beneficio Mifarma
Gana S/ 5 en monedero con esta compra
[Usar beneficio]
```

Inkafarma, MIA y Max no configuran el flag:

```bash
npm run serve:inkafarma
npm run serve:mia
npm run serve:max
```

Debe mantenerse:

```text
Checkout
Total: S/ 100
[Continuar compra]
```

## Comandos utiles

```bash
npm run refresh:fp-packages
npm run test:brand-config
npm run test:mifarma
npm run test:inkafarma
npm run build:mifarma
npm run build:inkafarma
npm run build:mia
npm run build:max
npm run graph
npm run affected:test
npm run affected:build
```

## Dependencias

`@fp/widgets-angular` no conoce marcas. Solo expone:

```html
<ng-content select="[checkoutExtension]" />
```

Mifarma compone su extension:

```html
<fp-checkout>
  @if (features.newCheckoutFlow) {
    <mf-new-checkout-flow />
  }
  @if (features.walletBenefitCheckout) {
    <mf-wallet-benefit-checkout />
  }
</fp-checkout>
```

## Cuando crear una lib Nx de marca

No se crea una lib por cada cambio pequeno. Se crea una lib Nx cuando la feature necesita ownership claro, tests propios, reglas de importacion o visibilidad en `nx graph`.

```text
Pequeno y local:
apps/mifarma/src/app/checkout/...

Feature de marca robusta:
libs/mifarma/new-checkout-flow
libs/mifarma/wallet-benefit-checkout

Feature reusable entre marcas:
libs/shared/checkout-benefits
```
