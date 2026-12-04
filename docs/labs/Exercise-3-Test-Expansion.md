# Ejercicio 3 - Expansión de pruebas

## Objetivo

Ampliar cobertura de `CartPage` y casos edge.

## Entregable

- Nuevos tests de carrito vacío y checkout
- Suite en verde

## Duración estimada

35 minutos

## Escenario

Tu equipo necesita reducir riesgo de regresiones en el carrito antes de agregar nuevas funcionalidades.

## Paso 1: Establecer línea base de pruebas

Desde `eCommApp`:

```powershell
npm run test:run
npm run test:coverage
```

Registrar:

1. cobertura inicial,
2. archivos con cobertura baja.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e3-step1-coverage-baseline.png](../assets/screenshots/e3-step1-coverage-baseline.png)

## Paso 2: Revisar pruebas actuales con Copilot

Prompts sugeridos:

```text
Analiza CartPage.test.tsx e identifica casos faltantes de borde y negativos.
```

```text
Propón pruebas priorizadas para aumentar cobertura sin sobre-mockear.
```

## Paso 3: Implementar tests adicionales

Agregar pruebas para:

1. carrito vacío (`Your cart is empty.`),
2. remoción de items hasta vaciar carrito,
3. submit de checkout (modal + confirmación),
4. cierre de mensaje de confirmación.

Prompt sugerido:

```text
Implementa los tests faltantes para CartPage con enfoque en escenarios edge.
```

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e3-step3-new-tests.png](../assets/screenshots/e3-step3-new-tests.png)

## Paso 4: Ejecutar y ajustar

Desde `eCommApp`:

```powershell
npm run test:run
npm run test:coverage
```

Si hay fallos:

```text
Corrige los tests fallidos y explica la causa raíz.
```

## Paso 5: Criterio de calidad

Revisar con Copilot:

```text
Evalúa si los tests siguen buenas prácticas (AAA, nombres claros, independencia).
```

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e3-step5-quality-review.png](../assets/screenshots/e3-step5-quality-review.png)

## Criterio de completitud

Completado cuando:

1. tests pasan en verde,
2. cobertura mejora respecto a línea base,
3. existe evidencia de al menos 3 nuevos escenarios útiles.



