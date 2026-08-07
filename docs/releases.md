# Versionamiento

## SemVer

```text
PATCH  1.2.2 -> 1.2.3  fix backward compatible
MINOR  1.2.2 -> 1.3.0  nueva capacidad backward compatible
MAJOR  1.x   -> 2.0.0  breaking change
```

La nueva capacidad de checkout es `MINOR`, porque agrega un punto de extension compatible y conserva el flujo anterior por defecto.

## Tags Git

En el repo core:

```text
widgets-angular@1.2.2
widgets-angular@1.3.0
```

El tag representa que commit genero esa version del paquete. No representa que marca debe usarla.

Evitar tags como:

```text
mifarma-widgets-1.3.0
new-checkout-mifarma
```

## Politica

El workspace converge a `@fp/widgets-angular@1.3.0`. No se mantienen versiones diferentes permanentes por marca dentro del codigo fuente.

