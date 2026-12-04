# Prerrequisitos y clonado local (Visual Studio)

## Requisitos mínimos

1. Visual Studio actualizado.
2. Git instalado.
3. Node.js LTS y npm.
4. Cuenta GitHub con acceso al repositorio.
5. Carpeta local recomendada: `C:\dev`.
6. Acceso habilitado a **Copilot in the cloud** y a **Copilot cloud agent** para el repositorio del workshop.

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

## Prerrequisito obligatorio para E5 (cloud agent)

La funcionalidad vigente en GitHub Docs se referencia como **Copilot in the cloud** (política) y **Copilot cloud agent** (agente para asignar issues).

### Habilitación rápida para admin

#### Si el cliente usa Copilot Business o Enterprise (organización)

1. **Organization owner**: ir a `Organization Settings -> Copilot -> Cloud`.
2. Confirmar política **Copilot in the cloud = Enabled**.
3. En **Repository access**, seleccionar `All repositories` o `Selected repositories` e incluir el repo del workshop.
4. En el repo del workshop: `Settings -> Actions -> General`.
5. En **Actions permissions**, permitir ejecución de GitHub Actions según política corporativa.

Referencia de GitHub Docs (Actions en repos):  
`https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-or-limiting-github-actions-for-a-repository`

Referencia de GitHub Docs (org):  
`https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-organization/manage-copilot-in-the-cloud`

#### Si el tenant hereda políticas de Enterprise

1. **Enterprise owner**: ir a `Enterprise Settings -> AI controls -> Copilot -> Configure features & clients`.
2. Confirmar **Copilot in the cloud** habilitado para la organización donde vive el repo.
3. Revisar la política de Actions a nivel enterprise/org y permitir uso en el repo del workshop.

Referencia de GitHub Docs (enterprise):  
`https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-agents/manage-copilot-in-the-cloud`
