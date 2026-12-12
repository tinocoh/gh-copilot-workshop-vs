# Prerrequisitos y ejecución local v2 (flujo recomendado)

Esta guía reemplaza el flujo operativo anterior para nuevas ejecuciones.

## Requisitos mínimos

1. Visual Studio actualizado.
2. Git instalado.
3. Node.js LTS y npm.
4. GitHub CLI (`gh`) instalado.
5. Acceso a la organización cliente en GitHub.
6. Carpeta local de trabajo: `C:\dev`.

## Variables

```powershell
$ORG="<ORG_CLIENTE>"
$REPO="gh-copilot-workshop-vs"
$USER="<github-user>"
```

## Bloque A (solo admin, una vez)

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

## Bloque B (todos los participantes, incluido admin si participa)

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
# Si el comando anterior devuelve "already exists" o error temporal, continuar.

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

## Reglas del workshop

1. Trabajar siempre en `workshop/$USER-$ORG`.
2. No hacer push directo a `main`.
3. Integrar cambios por Pull Request.

## Validación rápida antes de iniciar Ejercicio 1

```powershell
gh repo view "$ORG/$REPO"
git remote -v
git branch --show-current
```

Resultados esperados:

1. `origin` apunta al fork del participante.
2. `upstream` apunta al repo central de la org cliente.
3. `git config --get remote.upstream.pushurl` devuelve `no_push`.
4. `git log --oneline -n 1` devuelve un commit válido.

