# Ejercicio 7 - Gobernanza y personalización (rediseñado)

## Objetivo

Estandarizar resultados con instrucciones, prompts y agentes de repositorio.

## Entregable

- `.github/copilot-instructions.md`
- Prompt reusable
- Evidencia de mejora en consistencia y calidad

## Duración estimada

40 minutos

## Escenario

Distintas personas y sesiones generan respuestas inconsistentes (estilo, librerías, criterios de calidad). Necesitas gobernanza ligera y reutilizable.

## Paso 1: Crear instrucciones de repositorio

Archivo:

`/.github/copilot-instructions.md`

Incluir reglas como:

1. stack permitido,
2. convenciones de testing,
3. estándares de PR,
4. límites de alcance y seguridad.

Prompt sugerido:

```text
Genera un copilot-instructions.md para este repositorio que refuerce calidad, pruebas y cambios mínimos de riesgo.
```

## Paso 2: Definir prompt reutilizable

Crear prompt para tareas recurrentes (ej. agregar tests, revisar riesgos, preparar issue).

Estructura mínima:

1. objetivo,
2. entrada esperada,
3. formato de salida.

## Paso 3: Crear perfil de agente especializado (opcional por herramienta)

Definir rol con foco en:

1. revisión de seguridad,
2. revisión de testabilidad,
3. checklist de release.

## Paso 4: Probar consistencia antes/después

Ejecutar el mismo prompt con/sin instrucciones y comparar:

1. completitud,
2. apego a estándares,
3. retrabajo requerido.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e7-step4-before-after.png](../assets/screenshots/e7-step4-before-after.png)

## Paso 5: Registrar evidencia de valor

Documento breve con:

1. reglas que más redujeron errores,
2. mejoras observadas en PRs,
3. recomendaciones de adopción por equipo.

## Criterio de completitud

Completado cuando:

1. existen instrucciones de repo,
2. existe al menos un prompt reusable,
3. hay evidencia de mejora de consistencia frente a baseline.



