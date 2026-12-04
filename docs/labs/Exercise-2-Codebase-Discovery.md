# Ejercicio 2 - Descubrimiento del código con Copilot

## Objetivo

Usar Copilot para entender estructura, stack y build del proyecto.

## Entregable

- Resumen técnico de arquitectura
- Lista de archivos críticos
- Comandos clave de build/test

## Duración estimada

30 minutos

## Escenario

Ya tienes el proyecto corriendo. Ahora necesitas incorporarte rápido al equipo entendiendo:

1. qué hace la aplicación,
2. cómo está organizada,
3. cómo se construye y prueba.

## Paso 1: Configurar sesión de Copilot en Visual Studio

1. Abre el panel de chat de Copilot.
2. Verifica que estás autenticado con tu cuenta GitHub.
3. Selecciona modo de conversación para exploración (equivalente a preguntas de entendimiento, no edición masiva).

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e2-step1-copilot-ready.png](../assets/screenshots/e2-step1-copilot-ready.png)

## Paso 2: Entender propósito funcional de la app

Ejecuta prompts como:

```text
¿Cuál es el propósito principal de esta aplicación y qué flujo de usuario soporta?
```

```text
Dame un resumen funcional en 5 puntos para onboarding técnico.
```

Resultado esperado:

- descripción clara del dominio e-commerce,
- mención de catálogo, carrito y checkout.

## Paso 3: Mapear estructura del código

Prompts sugeridos:

```text
Explica la estructura del proyecto y la responsabilidad de cada carpeta principal.
```

```text
¿Qué archivos debo revisar primero para entender estado, UI y datos?
```

Checklist esperado:

1. `src/App.tsx`
2. `src/context/CartContext.tsx`
3. `src/components/CartPage.tsx`
4. `src/components/ProductList.tsx`
5. `src/data/products.ts`

## Paso 4: Identificar stack y comandos operativos

Prompts sugeridos:

```text
¿Qué tecnologías usa este proyecto y para qué?
```

```text
Extrae comandos para correr, probar y construir la app.
```

Comandos esperados:

Desde `eCommApp`:

```powershell
npm run dev
npm run test:run
npm run test:coverage
npm run build
```

## Paso 5: Registrar hallazgos de onboarding

Guardar en una nota corta:

1. arquitectura,
2. flujo de datos,
3. comandos clave,
4. dudas técnicas.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e2-step5-onboarding-notes.png](../assets/screenshots/e2-step5-onboarding-notes.png)

## Criterio de completitud

Completado cuando el participante produce:

1. resumen funcional,
2. mapa de archivos críticos,
3. lista de comandos de operación diaria.



