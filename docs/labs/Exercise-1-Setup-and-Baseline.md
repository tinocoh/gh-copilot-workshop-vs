# Ejercicio 1 - Setup y baseline

## Objetivo

Dejar el entorno listo en Visual Studio y validar ejecución local del proyecto.

## Entregable

- Repo clonado y fork de participante configurado
- Dependencias instaladas
- App ejecutando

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

## Paso 2: Clonar y configurar fork de participante (ruta principal)

### Opción A (Git CLI)

```powershell
cd C:\dev
$ORG="<ORG_CLIENTE>"
$USER="<github-user>"
git clone https://github.com/$ORG/gh-copilot-workshop-vs.git
cd gh-copilot-workshop-vs
gh repo fork $ORG/gh-copilot-workshop-vs --clone=false
git remote rename origin upstream
git remote add origin https://github.com/$USER/gh-copilot-workshop-vs.git
git remote set-url --push upstream no_push
git checkout -b workshop/<github-user>-<empresa>
```

### Opción B (Visual Studio)

1. Abre Visual Studio.
2. Selecciona **Clone a repository**.
3. Pega la URL central del workshop (`https://github.com/<ORG_CLIENTE>/gh-copilot-workshop-vs.git`).
4. Define carpeta destino en `C:\dev`.
5. Abre la solución/carpeta del proyecto y ejecuta en terminal integrada la secuencia de fork/remotes/rama de la opción Git CLI.

## Paso 3: Resolver restricciones corporativas (si aplica)

Si el cliente bloquea clonado público o fork personal:

1. **Alternativa 1:** descargar **ZIP release** firmado y extraer en `C:\dev`.
2. **Alternativa 2:** usar mirror interno (GitHub Enterprise del cliente).
3. **Alternativa 3:** usar repo central interno con rama por participante (`workshop/<github-user>-<empresa>`) sin fork.

Si `npm install` está restringido:

1. Configurar registry corporativo.
2. Usar lockfile + cache aprobada por IT.
3. Ejecutar instalación desde red permitida y reutilizar artefactos.

## Paso 4: Instalar dependencias y ejecutar baseline

Desde `eCommApp`:

```powershell
Set-Location C:\dev\gh-copilot-workshop-vs\eCommApp
npm install
npm run dev
```

Abre el sitio local y valida:

1. Vista de **Products**.
2. Cambio a **Cart**.
3. Presencia del botón **Contact Us**.

Antes del paso 5:

1. Detén el servidor local con `Ctrl + C` en la misma terminal.
2. Confirma que sigues en la carpeta `eCommApp`.

## Paso 5: Verificación mínima de calidad

Desde `eCommApp`:

```powershell
Set-Location C:\dev\gh-copilot-workshop-vs\eCommApp
npm run test:run
npm run build
```

Resultado esperado:

- tests en verde,
- build exitosa.

## Criterio de completitud

Se considera completado cuando el participante deja evidencia de:

1. Código local funcional.
2. Tests ejecutados.
3. Build generada sin errores.
