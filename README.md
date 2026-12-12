# GitHub Copilot Workshop (Visual Studio Edition)

Proyecto base para construir un workshop de GitHub Copilot, optimizado para Visual Studio y GitHub, sin dependencias de costo en Azure para los participantes finales.

## Estructura

- `eCommApp/`: aplicación base (React + TypeScript + Vite).
- `docs/labs/`: guías de ejercicios.
- `docs/participants/`: guía para asistentes.
- `assets/screenshots/`: capturas para documentación paso a paso.

## Principios del workshop

1. Solo dependencias de pago en plataforma GitHub (Copilot/Actions según uso).
2. Sin servicios obligatorios de Azure de pago para ejecutar los ejercicios.
3. Medición por resultados (calidad, tiempo, cobertura) por encima de pasos acoplados a un IDE específico.

## Inicio rápido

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
cd eCommApp
npm install
npm run dev
```

Prerrequisitos y alternativas corporativas: `docs/participants/prerequisites-and-clone.md`.

## Documentación clave

1. Labs: `docs/labs/README.md`
2. Prerrequisitos de participantes: `docs/participants/prerequisites-and-clone.md`

## Vista web tipo CloudLabs (GitHub Pages)

Este repositorio incluye un portal navegable con MkDocs Material.

### Ejecutar local

```powershell
python -m pip install -r requirements-docs.txt
python -m mkdocs serve -f mkdocs.public.yml
```

Abrir: `http://127.0.0.1:8000`

### Publicación

El workflow `.github/workflows/docs-pages.yml` publica automáticamente el sitio al hacer push en `main`.
