# Ejercicio 4 - Trabajo con Agent orientado a objetivos

## Objetivo

Llegar a meta de cobertura usando Plan + Agent.

## Entregable

- Plan documentado
- Evidencia de iteraciones del agente
- Cobertura objetivo alcanzada

## Duración estimada

45 minutos

## Escenario

Necesitas subir cobertura global a un objetivo definido sin microgestionar cambios archivo por archivo.

## Meta recomendada

Al menos **80%** de líneas en el módulo de app (`src/`), o mejora sustancial acordada por el grupo.

## Paso 1: Levantar baseline

Desde `eCommApp`:

```powershell
npm run test:coverage
```

Registrar cobertura inicial.

## Paso 2: Crear plan en modo Plan

Prompt sugerido:

```text
Crea un plan para subir cobertura a 80% priorizando los archivos de mayor riesgo funcional.
```

Validar que el plan incluya:

1. prioridad por riesgo,
2. estrategia de tests (unit/component),
3. validación iterativa.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e4-step2-plan-mode.png](../assets/screenshots/e4-step2-plan-mode.png)

## Paso 3: Ejecutar en modo Agent

Prompt sugerido:

```text
Implementa el plan y ejecuta pruebas en cada iteración hasta acercarte o alcanzar la meta.
```

Revisar que:

1. el agente haga cambios acotados,
2. mantenga compilación en verde,
3. reporte progreso.

## Paso 4: Revisión de resultados

Desde `eCommApp`:

```powershell
npm run test:coverage
```

Comparar:

- cobertura inicial,
- cobertura final,
- diferencia porcentual.

## Paso 5: Post-mortem técnico

Prompt sugerido:

```text
Explica qué decisiones tomaste para priorizar archivos y qué riesgos quedaron abiertos.
```

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e4-step5-agent-retro.png](../assets/screenshots/e4-step5-agent-retro.png)

## Criterio de completitud

Completado cuando:

1. hay mejora medible de cobertura,
2. existe plan + ejecución + evidencia,
3. pruebas y build permanecen estables.



