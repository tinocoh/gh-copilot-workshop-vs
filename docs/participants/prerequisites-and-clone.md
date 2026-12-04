# Prerrequisitos y clonado local (Visual Studio)

## Requisitos mínimos

1. Visual Studio actualizado.
2. Git instalado.
3. Node.js LTS y npm.
4. Cuenta GitHub con acceso al repositorio.
5. Carpeta local recomendada: `C:\dev`.

## Ruta principal de clonado

### Git CLI

```powershell
cd C:\dev
git clone https://github.com/tinocoh/gh-copilot-workshop-vs.git
cd gh-copilot-workshop-vs\eCommApp
npm install
```

### Visual Studio

1. **Clone a repository**.
2. URL del repositorio.
3. Destino local en `C:\dev`.
4. Abrir proyecto y ejecutar terminal integrada.

## Si tu empresa restringe clonado público

1. Usar mirror interno aprobado.
2. Descargar ZIP release y extraer en `C:\dev`.
3. Solicitar importación del repo al tenant interno.

## Si tu empresa restringe npm público

1. Configurar registry corporativo.
2. Reintentar `npm install`.
3. Escalar con IT si hay bloqueo de proxy/certificado.
