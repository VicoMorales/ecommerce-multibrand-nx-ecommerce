# Estrategia De Tests

## Cambio en libreria de Mifarma

Si cambia `libs/mifarma/new-checkout-flow` o `libs/mifarma/wallet-benefit-checkout`:

```text
Unit tests:        mifarma
Functional QA:    Mifarma
Technical build:  mifarma
Deployment:       Mifarma
```

## Cambio compatible en widgets-angular

Si cambia `@fp/widgets-angular`:

```text
Unit tests:          widgets-angular
Functional QA:      Mifarma
Technical validation: mifarma, inkafarma, mia, max
Deployment:         Mifarma
```

No se hace E2E completo de todas las marcas solo por un cambio compatible. Si el contrato se rompe, ahi si corresponde validacion transversal completa.
