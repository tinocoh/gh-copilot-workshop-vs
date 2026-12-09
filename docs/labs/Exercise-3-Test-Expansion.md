# Ejercicio 3 - Expansión de pruebas

## Objetivo

Ampliar cobertura de `CartPage` y casos edge.

## Entregable

- Nuevos tests de carrito vacío y checkout
- Suite en verde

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

## Paso 2: Revisar pruebas actuales con Copilot (modo Ask)

Prompts sugeridos:

```text
Analiza CartPage.test.tsx e identifica casos faltantes de borde y negativos.
```

```text
Propón pruebas priorizadas para aumentar cobertura sin sobre-mockear.
```

## Paso 3: Implementar tests adicionales (modo Agent)

Agregar pruebas para:

1. carrito vacío (`Your cart is empty.`),
2. remoción de items hasta vaciar carrito,
3. submit de checkout (modal + confirmación),
4. cierre de mensaje de confirmación.

Prompt sugerido:

```text
Implementa los tests faltantes para CartPage con enfoque en escenarios edge.
```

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

Si el agente muestra errores intermedios durante la ejecución, usa como criterio de cierre el estado final (tests/build en verde).

## Paso 5: Criterio de calidad (modo Ask)

Revisar con Copilot:

```text
Evalúa si los tests siguen buenas prácticas (AAA, nombres claros, independencia).
```

## Paso 6: Cierre técnico y checkpoint

Para no arrastrar cambios ambiguos al siguiente ejercicio:

```powershell
git status -sb
git add -A
git commit -m "Checkpoint: fin Ejercicio 3"
```

## Criterio de completitud

Completado cuando:

1. tests pasan en verde,
2. cobertura mejora respecto a línea base,
3. existe evidencia de al menos 3 nuevos escenarios útiles.


