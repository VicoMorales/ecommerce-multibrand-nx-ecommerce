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
}
```

El default global es `false`. Solo Mifarma hace override con `provideBrandFeatures({ newCheckoutFlow: true })`.

## Nx graph

Como core y ecommerce son repos separados, `nx graph` en ecommerce muestra las apps y librerias del repo consumidor. Los paquetes `@fp/*` se ven como dependencias externas, no como nodos internos del grafo.

