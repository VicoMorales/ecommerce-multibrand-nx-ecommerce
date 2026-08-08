# Guion Demo 5-10 Minutos

1. Abrir ambos repos y explicar la separacion core / ecommerce.
2. Mostrar `@fp/widgets-angular` en core y el tag `widgets-angular@1.2.2`.
3. Mostrar el cambio `1.3.0`: content projection con `[checkoutExtension]`.
4. Recalcar que `widgets-angular` no importa Mifarma ni evalua marcas.
5. Mostrar `BrandFeatures`, `DEFAULT_BRAND_FEATURES` y `BRAND_FEATURES`.
6. Mostrar que solo Mifarma llama `provideBrandFeatures({ newCheckoutFlow: true, walletBenefitCheckout: true })`.
7. Mostrar las dos features de marca:
   - `libs/mifarma/new-checkout-flow`
   - `libs/mifarma/wallet-benefit-checkout`
8. Explicar que no se crea una version por marca; se crean capacidades aisladas y componibles cuando el cambio lo justifica.
9. Ejecutar `npm run serve:mifarma` y mostrar el nuevo flujo mas el beneficio de monedero.
10. Ejecutar `npm run serve:inkafarma` y mostrar el flujo anterior.
11. Ejecutar `npm run graph` para explicar dependencias internas del repo ecommerce.
12. Cerrar con deployment: Mifarma puede desplegar hoy un artifact con `widgets-angular@1.3.0`; las otras marcas siguen con sus artifacts anteriores hasta su proximo build + deploy.
