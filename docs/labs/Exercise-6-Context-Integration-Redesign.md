# Ejercicio 6 - Integración de contexto (rediseñado)

## Objetivo

Maximizar valor de integraciones de contexto sin acoplarse a UI específica de VS Code.

## Entregable

- Flujo con herramientas GitHub aplicables en Visual Studio
- Evidencia de reducción de contexto manual

## Duración estimada

35 minutos

## Escenario

El equipo pierde tiempo cambiando entre IDE, navegador y documentación externa. Necesitas traer contexto operativo al flujo de desarrollo.

## Enfoque de rediseño

Este ejercicio mide **resultado**, no una UI concreta:

1. recuperar información de trabajo (issues/docs),
2. transformarla en acciones de desarrollo,
3. reducir cambios de contexto manual.

## Paso 1: Levantar contexto de backlog

Prompt sugerido:

```text
Lista los issues abiertos más relevantes para este repositorio y resume prioridad/impacto.
```

Entregable:

- top 3 issues con recomendación de ejecución.

## Paso 2: Crear issue técnico desde la sesión

Prompt sugerido:

```text
Crea un issue llamado "Improve cart UX for quantity adjustments" con criterios de aceptación y definición de terminado.
```

Validar que el issue creado incluya:

1. alcance claro,
2. aceptación medible,
3. riesgos/notas.

## Paso 3: Usar contexto documental para decidir arquitectura

Prompt sugerido:

```text
Con base en el código y estructura actual, recomienda 2 opciones de implementación y sus trade-offs.
```

## Paso 4: Medir reducción de fricción

Registrar:

1. tareas resueltas sin salir del flujo principal,
2. número de saltos manuales evitados,
3. tiempo aproximado ahorrado.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e6-step4-context-flow.png](../assets/screenshots/e6-step4-context-flow.png)

## Criterio de completitud

Completado cuando:

1. se crea o consulta contexto real de trabajo,
2. se transforma en artefactos accionables (issue/plan),
3. se documenta mejora de productividad por menor contexto manual.



