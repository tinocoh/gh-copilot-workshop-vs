# Prerrequisitos y ejecución local v3 (flujo recomendado)

Esta guía consolida el flujo operativo validado para nuevas ejecuciones. Está alineada al modelo de menor riesgo: **repo central interno en la organización cliente + fork personal de cada participante + rama propia + PR hacia `main` protegido**.

## Requisitos mínimos

1. Visual Studio actualizado, con soporte para desarrollo web/Node.js.
2. Git instalado y disponible en terminal.
3. Node.js LTS y npm.
4. GitHub CLI (`gh`) instalado.
5. Cuenta GitHub con acceso al repo central de la organización cliente.
6. Carpeta local recomendada: `C:\dev` (no OneDrive o carpetas sincronizadas).
7. Copilot habilitado para el usuario y habilitación de Copilot in the cloud/cloud agent para el taller.

## Convención de rama

Cada participante, incluido el admin si participa, usa una rama única:

```text
workshop/<github-user>-<empresa>
```

Ejemplo:

```text
workshop/htinoco-tinocodemos
```

## Variables

```powershell
$ORG="<ORG_CLIENTE>"
$REPO="gh-copilot-workshop-vs"
$USER="<github-user>"
```

Los valores `<ORG_CLIENTE>`, `<github-user>` y `<empresa>` deben sustituirse antes de ejecutar. No conservar los símbolos `< >` en comandos reales.

## Bloque A (solo admin, una sola vez)

Ejecutar una línea por vez.

```powershell
gh auth login
gh auth status
gh auth setup-git
git config --get credential.helper

Set-Location C:\dev
git clone https://github.com/tinocoh/gh-copilot-workshop-vs.git gh-copilot-workshop-vs-src
Set-Location C:\dev\gh-copilot-workshop-vs-src

gh repo create "$ORG/$REPO" --internal
git remote rename origin upstream
git remote add origin "https://github.com/$ORG/$REPO.git"

git push -u origin --all
git push origin --tags
gh repo view "$ORG/$REPO"
```

Antes del taller, el admin también debe:

1. Dar permisos de escritura a participantes o al team autorizado.
2. Proteger `main` exigiendo Pull Request y sin push directo.
3. Habilitar GitHub Actions según política corporativa.
4. Habilitar Copilot in the cloud y Copilot cloud agent en enterprise/org/repo.
5. Ejecutar un piloto con al menos un usuario no-owner.

### Plan B si el fork público está bloqueado

Si la política enterprise u org bloquea forking o visibilidad pública:

1. Crear el repo central como `Internal` o `Private` en la org cliente.
2. Copiar el contenido desde el repo fuente al repo central.
3. Dar permisos a participantes.
4. Continuar con ramas `workshop/<github-user>-<empresa>` y PR a `main`.

No ejecutar fork personal como parte obligatoria en este plan B.

## Bloque B (todos los participantes, incluido un admin que participa)

```powershell
gh auth login
gh auth status
gh auth setup-git
git config --get credential.helper

Set-Location C:\dev
if (Test-Path "C:\dev\$REPO") { Rename-Item "C:\dev\$REPO" ("$REPO-bak-" + (Get-Date -Format yyyyMMdd-HHmmss)) }

git clone "https://github.com/$ORG/$REPO.git"
Set-Location "C:\dev\$REPO"

gh repo fork "$ORG/$REPO" --clone=false
# Si ya existe el fork o GitHub devuelve un error temporal, continuar con los remotes y validaciones.

git remote rename origin upstream
git remote add origin "https://github.com/$USER/$REPO.git"
git remote set-url --push upstream no_push

git fetch upstream
git checkout -B "workshop/$USER-$ORG" upstream/main

git remote -v
git branch --show-current
git status
git config --get remote.upstream.pushurl
git log --oneline -n 1

Set-Location .\eCommApp
npm install
```

### Validación obligatoria

El resultado debe cumplir todo lo siguiente:

1. Rama activa: `workshop/<github-user>-<org>`.
2. `origin` apunta al fork personal del participante.
3. `upstream` apunta al repo central de la organización cliente.
4. `git config --get remote.upstream.pushurl` devuelve `no_push`.
5. `git log --oneline -n 1` muestra un commit válido basado en `main`.

## Reglas obligatorias

1. Trabajar siempre en la rama propia.
2. No hacer push directo a `main`.
3. Integrar cambios por Pull Request.
4. Si el fork está bloqueado, usar rama directa en el repo central según el Plan B.
5. Todo admin que participe usa el mismo flujo que los demás participantes.

## Anexo administrativo: preflight para E5 (cloud agent)

Este anexo complementa el flujo técnico y el documento administrativo inicial del workshop.

### Qué sí configurar

1. Habilitar Copilot in the cloud en enterprise/org según licencia y política.
2. Habilitar Copilot cloud agent para el repo central del workshop.
3. Habilitar GitHub Actions según política corporativa.
4. Proteger `main` sin push directo y con merge por PR.
5. Dar permisos Write a participantes o teams autorizados.
6. Ejecutar piloto previo con 1–2 usuarios no-owner.

### Qué no configurar inicialmente

1. No exigir aprobaciones complejas si no habrá revisores dedicados.
2. No exigir checks largos o no probados como requisito de merge.
3. No bloquear creación de ramas para participantes.
4. No activar reglas estrictas no probadas en piloto.

### Piloto recomendado

1. Crear issue de prueba en el repo central.
2. Validar que Copilot aparece en Assignees.
3. Crear rama `workshop/<github-user>-<empresa>`.
4. Confirmar push al fork o rama central según plan seleccionado.
5. Confirmar apertura de PR sin push directo a `main`.

## Troubleshooting

### HTTP 401: Bad credentials

```powershell
gh auth status
gh auth switch -u <usuario_correcto>
gh auth setup-git
```

### HTTP 403: fork policy

La política puede bloquear forks públicos o externos. Validar:

1. Enterprise owner: política de fork en enterprise.
2. Organization owner: permisos de creación/repositorio en la org.
3. Reintentar con `gh repo fork "$ORG/$REPO" --org "$ORG" --clone=false` solo si corresponde.
4. Si persiste, activar Plan B sin fork.

### Carpeta local ya existe

La guía renombra automáticamente la carpeta anterior conservándola como respaldo local con sufijo de fecha/hora.

### Rama sin commits o carpeta sin historial

1. Verificar que el clon se hizo desde el repo central interno.
2. Ejecutar `git fetch upstream`.
3. Crear/recrear la rama desde `upstream/main`.
4. Ejecutar `git log --oneline -n 1`.

## Puntos aún por cerrar antes de ejecución masiva

1. Validar participante real no-owner con cuenta, fork y creación de PR.
2. Confirmar policy/visibilidad final del repo central en el tenant cliente.
3. Confirmar rutas actuales de Copilot in the cloud y cloud agent en la UI exacta del cliente.
4. Confirmar permisos de Actions y checks antes de E5.
5. Confirmar que branch protection no bloquea al admin-participante mientras conserva PR obligatorio.
6. Confirmar registry npm corporativo/proxy/certificados en equipos cliente.
7. Mantener E1 en la guía web alineado con este preflight: comenzar en `C:\dev\gh-copilot-workshop-vs\eCommApp`.
8. Validar experiencia en Visual Studio y VS Code; documentar diferencias solo en UI/terminal, no en objetivos.
