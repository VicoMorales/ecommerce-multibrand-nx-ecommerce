# Deployment

## Antes

```text
Mifarma PRD    -> artifact con widgets-angular 1.2.2
Inkafarma PRD  -> artifact con widgets-angular 1.2.2
MIA PRD        -> artifact con widgets-angular 1.2.2
Max PRD        -> artifact con widgets-angular 1.2.2
```

## Release de Mifarma

Se actualiza el repo a `@fp/widgets-angular@1.3.0`, pero se ejecuta solo:

```bash
nx build mifarma
```

Se despliega solo el artifact de Mifarma.

```text
Mifarma PRD    -> artifact nuevo / widgets-angular 1.3.0
Inkafarma PRD  -> artifact anterior / widgets-angular 1.2.2
MIA PRD        -> artifact anterior / widgets-angular 1.2.2
Max PRD        -> artifact anterior / widgets-angular 1.2.2
```

Esto es valido porque actualizar `package.json` no modifica una aplicacion ya desplegada. Angular compila las dependencias dentro del artifact. Una marca cambia solo cuando se hace build + deploy de esa aplicacion.

## Futuro

Si despues Inkafarma recibe otro cambio y se reconstruye desde `main`, usara `@fp/widgets-angular@1.3.0`. Aun asi conserva el checkout anterior porque `newCheckoutFlow` sigue en `false` por default.

