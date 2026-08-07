# Guion Demo 5-10 Minutos

1. Abrir ambos repos y explicar la separacion core / ecommerce.
2. Mostrar `@fp/widgets-angular` en core y el tag `widgets-angular@1.2.2`.
3. Mostrar el cambio `1.3.0`: content projection con `[checkoutExtension]`.
4. Recalcar que `widgets-angular` no importa Mifarma ni evalua marcas.
5. Mostrar `BrandFeatures`, `DEFAULT_BRAND_FEATURES` y `BRAND_FEATURES`.
6. Mostrar que solo Mifarma llama `provideBrandFeatures({ newCheckoutFlow: true })`.
7. Ejecutar `npm run serve:mifarma` y mostrar el nuevo flujo.
8. Ejecutar `npm run serve:inkafarma` y mostrar el flujo anterior.
9. Ejecutar `npm run graph` para explicar dependencias internas del repo ecommerce.
10. Cerrar con deployment: Mifarma puede desplegar hoy un artifact con `widgets-angular@1.3.0`; las otras marcas siguen con sus artifacts anteriores hasta su proximo build + deploy.

