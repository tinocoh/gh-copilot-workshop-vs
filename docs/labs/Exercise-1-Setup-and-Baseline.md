# Ejercicio 1 - Setup y baseline

## Objetivo

Dejar el entorno listo en Visual Studio y validar ejecución local del proyecto.

## Entregable

- Repo clonado
- Dependencias instaladas
- App ejecutando

## Duración estimada

30 minutos

## Prerrequisitos

1. Visual Studio actualizado (con soporte para desarrollo web/Node.js).
2. Git instalado y disponible en terminal.
3. Node.js LTS instalado.
4. Acceso a GitHub con Copilot habilitado.
5. Carpeta local fuera de sincronización empresarial (usar `C:\dev`).

## Escenario

Acabas de unirte al equipo de **The Daily Harvest** y necesitas dejar el entorno listo para trabajar con GitHub Copilot en un proyecto real de e-commerce.

## Paso 1: Preparar ubicación local de trabajo

1. Crea `C:\dev` si no existe.
2. Confirma que trabajarás en `C:\dev\gh-copilot-workshop-vs`.
3. Evita carpetas sincronizadas por OneDrive/SharePoint para prevenir conflictos de rendimiento y políticas de archivos.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e1-step1-workfolder.png](../assets/screenshots/e1-step1-workfolder.png)

## Paso 2: Clonar el repositorio (ruta principal)

### Opción A (Git CLI)

```powershell
cd C:\dev
git clone https://github.com/tinocoh/gh-copilot-workshop-vs.git
cd gh-copilot-workshop-vs
```

### Opción B (Visual Studio)

1. Abre Visual Studio.
2. Selecciona **Clone a repository**.
3. Pega la URL del repositorio.
4. Define carpeta destino en `C:\dev`.
5. Abre la solución/carpeta del proyecto.

> Screenshots sugeridos:
> - `e1-step2-clone-vs-url.png`
>   
>   ![Screenshot - e1-step2-clone-vs-url](../assets/screenshots/e1-step2-clone-vs-url.png)
> - `e1-step2-clone-vs-location.png`
>   
>   ![Screenshot - e1-step2-clone-vs-location](../assets/screenshots/e1-step2-clone-vs-location.png)

## Paso 3: Resolver restricciones corporativas (si aplica)

Si el cliente bloquea `git clone` desde GitHub público:

1. **Alternativa 1:** descargar **ZIP release** firmado y extraer en `C:\dev`.
2. **Alternativa 2:** usar mirror interno (GitHub Enterprise del cliente).
3. **Alternativa 3:** importar repo vía equipo IT y clonar desde remoto interno.

Si `npm install` está restringido:

1. Configurar registry corporativo.
2. Usar lockfile + cache aprobada por IT.
3. Ejecutar instalación desde red permitida y reutilizar artefactos.

## Paso 4: Instalar dependencias y ejecutar baseline

Desde `eCommApp`:

```powershell
npm install
npm run dev
```

Abre el sitio local y valida:

1. Vista de **Products**.
2. Cambio a **Cart**.
3. Presencia del botón **Contact Us**.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e1-step4-app-running.png](../assets/screenshots/e1-step4-app-running.png)

## Paso 5: Verificación mínima de calidad

Desde `eCommApp`:

```powershell
npm run test:run
npm run build
```

Resultado esperado:

- tests en verde,
- build exitosa.

> Screenshot sugerido:
>
> ![Screenshot - ../assets/screenshots/e1-step5-tests-build.png](../assets/screenshots/e1-step5-tests-build.png)

## Criterio de completitud

Se considera completado cuando el participante deja evidencia de:

1. Código local funcional.
2. Tests ejecutados.
3. Build generada sin errores.


