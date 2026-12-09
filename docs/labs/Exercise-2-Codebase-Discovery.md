# Ejercicio 2 - Descubrimiento del código con Copilot

## Objetivo

Usar Copilot para entender estructura, stack y build del proyecto.

## Entregable

- Resumen técnico de arquitectura
- Lista de archivos críticos
- Comandos clave de build/test

## Escenario

Ya tienes el proyecto corriendo. Ahora necesitas incorporarte rápido al equipo entendiendo:

1. qué hace la aplicación,
2. cómo está organizada,
3. cómo se construye y prueba.

## Paso 1: Configurar sesión de Copilot en Visual Studio

1. Abre el panel de chat de Copilot.
2. Verifica que estás autenticado con tu cuenta GitHub.
3. Selecciona modo **Ask** (Interactive/Manual) para exploración y entendimiento.

## Paso 2: Definir contexto operativo de la sesión (modo Ask)

Antes de ejecutar los prompts técnicos, envía este prompt de encuadre:

```text
Contexto de trabajo:

Trabaja SOLO con el repositorio/carpeta abierta en el IDE (eCommApp). Ignora cualquier otro tema de la sesión.

Objetivo operativo:
En cada interacción, responde la solicitud actual y deja trazabilidad mínima para construir una nota técnica acumulativa al cierre, sin depender de memoria externa.

Reglas:
1) No uses memoria fuera de este proyecto.
2) Basa respuestas en evidencia verificable del código abierto.
3) En cada afirmación clave, agrega referencia [ruta/archivo] o [comando].
4) Si algo no se puede comprobar, marca "No confirmado" + qué falta validar.
5) No inventes rutas, componentes, comandos ni comportamiento.

Salida obligatoria en cada respuesta:
Incluye al final un bloque corto llamado "Insumos para nota" con 4 líneas:
- Arquitectura:
- Flujo de datos:
- Comandos clave:
- Dudas técnicas:

Reglas del bloque:
- Máximo 1 bullet por línea.
- Solo hechos confirmados; si no hay, usa "No confirmado".
- Reutilizable tal cual para un archivo Markdown final.

Cuando yo escriba: "Consolidar nota":
1) Genera una nota final en Markdown con secciones exactas:
   - Arquitectura
   - Flujo de datos
   - Comandos clave
   - Dudas técnicas
   - Validaciones pendientes (0–3 ítems)
2) Crea (o actualiza) el archivo `onboarding-notas.md` en la raíz de `eCommApp`.
3) Guarda el archivo.
4) Muéstrame el contenido final y confirma la ruta exacta guardada.
Si no puedes escribir archivos en este modo, indícalo explícitamente y entrega el contenido listo para pegar.
```

## Paso 3: Entender propósito funcional de la app (modo Ask)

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

## Paso 4: Mapear estructura del código (modo Ask)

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

## Paso 5: Identificar stack y comandos operativos (modo Ask)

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

## Paso 6: Consolidar y guardar hallazgos de onboarding

1. Cambia a modo **Agent** para permitir escritura de archivo.
2. Ejecuta este prompt:

```text
Consolidar nota
```

3. Verifica que `onboarding-notas.md` incluya:

   1. arquitectura,
   2. flujo de datos,
   3. comandos clave,
   4. dudas técnicas.

## Criterio de completitud

Completado cuando el participante produce:

1. resumen funcional,
2. mapa de archivos críticos,
3. lista de comandos de operación diaria.


