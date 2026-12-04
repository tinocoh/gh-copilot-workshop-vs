# Ejercicio 5 - Flujo con cloud agent

## Objetivo

Delegar una mejora funcional por Issue y cerrar ciclo PR.

## Entregable

- Issue asignado a Copilot
- PR generado por cloud agent
- Merge + sincronización local

## Duración estimada

45 minutos

## Escenario

Quieres liberar capacidad del equipo delegando un cambio incremental a cloud agent.

## Preflight de capacidad (obligatorio)

Antes de ejecutar el ejercicio, valida en GitHub:

1. **Copilot in the cloud** habilitado para la organización/repositorio.
2. **Copilot cloud agent** disponible en el repositorio.
3. En el issue, **Copilot** aparece en la lista de **Assignees**.
4. GitHub Actions habilitado para que el PR ejecute checks.

Si no puedes asignar el issue al bot (por ejemplo, error de permisos), aplica fallback:

1. Resolver el issue con Copilot Chat/Agent local en Visual Studio.
2. Abrir PR manual con el mismo alcance y criterios de aceptación.
3. Continuar el resto del ejercicio desde el PR manual.

## Paso 1: Crear issue bien definido

En GitHub, crear issue con:

1. user story,
2. criterios de aceptación,
3. restricciones de implementación.

Prompt base para descripción:

```text
Feature: Contact Us page
- Form con nombre, email y mensaje
- Botón Submit
- Mensaje de confirmación al enviar
- Limpieza de campos al finalizar
```

## Paso 2: Asignar a Copilot cloud agent

1. Asignar issue a Copilot.
2. Confirmar creación de sesión y PR draft.
3. Monitorear progreso en timeline/sesión.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e5-step2-agent-assigned.png](../assets/screenshots/e5-step2-agent-assigned.png)

## Paso 3: Revisar PR generado

Checklist:

1. alcance cumple criterios,
2. tests incluidos/actualizados,
3. no rompe flujo existente.

Prompt sugerido en revisión:

```text
Resume los cambios del PR, riesgos y pruebas ejecutadas.
```

## Paso 4: Aprobar, merge y sincronizar local

1. Marcar ready for review (si aplica).
2. Merge PR.
3. Desde `eCommApp`, sincronizar local:

```powershell
git pull
npm run test:run
```

## Paso 5: Verificación funcional

1. Ejecutar app.
2. Confirmar que la funcionalidad nueva está disponible.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e5-step5-feature-verified.png](../assets/screenshots/e5-step5-feature-verified.png)

## Criterio de completitud

Completado cuando:

1. issue pasa a PR y merge,
2. cambios sincronizados localmente,
3. funcionalidad validada sin regresiones evidentes.



