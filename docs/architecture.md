# Arquitectura

## Separacion core / ecommerce

La demo usa dos repos porque replica el flujo real:

```mermaid
flowchart LR
  Core["ecommerce-multibrand-nx-core\n@fp/widgets-angular 1.3.0"] --> Pack["dist/packages/*.tgz"]
  Pack --> Ecommerce["ecommerce-multibrand-nx-ecommerce"]
  Ecommerce --> Mifarma["apps/mifarma"]
  Ecommerce --> Inkafarma["apps/inkafarma"]
  Ecommerce --> Mia["apps/mia"]
  Ecommerce --> Max["apps/max"]
```

Core publica librerias compartidas. Ecommerce las consume como paquetes, igual que un storefront que instala tarballs locales o versiones publicadas.

## Regla de dependencias

`@fp/widgets-angular` define comportamiento transversal y puntos de extension. No importa componentes de marca y no pregunta por `brand === 'mifarma'`.

La direccion correcta es:

```text
Mifarma -> @fp/widgets-angular
Mifarma -> libs/mifarma/new-checkout-flow
Mifarma -> libs/mifarma/wallet-benefit-checkout
```

La direccion prohibida es:

```text
@fp/widgets-angular -> Mifarma
```

## Feature flag

El contrato compartido vive en `libs/shared/brand-config`:

```ts
interface BrandFeatures {
  newCheckoutFlow: boolean;
  walletBenefitCheckout: boolean;
}
```

El default global de cada capacidad es `false`. Solo Mifarma hace override:

```ts
provideBrandFeatures({
  newCheckoutFlow: true,
  walletBenefitCheckout: true,
});
```

## Granularidad de proyectos Nx

Crear una lib Nx de marca no significa versionar el producto por marca. Significa darle ownership y limites arquitectonicos a una capacidad que puede crecer.

```text
apps/mifarma/src/app/...                 cambio pequeno y local
libs/mifarma/new-checkout-flow           feature de marca con ownership
libs/mifarma/wallet-benefit-checkout     otra capacidad de marca aislada
libs/shared/checkout-benefits            capacidad reusable entre marcas
```

## Nx graph

Como core y ecommerce son repos separados, `nx graph` en ecommerce muestra las apps y librerias del repo consumidor. Los paquetes `@fp/*` se ven como dependencias externas, no como nodos internos del grafo.
