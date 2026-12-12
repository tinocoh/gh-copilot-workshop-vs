# Prerrequisitos y ejecución local (Visual Studio)

## Requisitos mínimos

1. Visual Studio actualizado.
2. Git instalado.
3. Node.js LTS y npm.
4. Cuenta GitHub con acceso al repositorio central del workshop en la organización cliente.
5. Carpeta local recomendada: `C:\dev`.
6. Acceso habilitado a **Copilot in the cloud** y a **Copilot cloud agent** para el repositorio del workshop.

## Estrategia operativa recomendada (menor riesgo)

1. El **admin** prepara un repositorio central en la org cliente.
2. Cada participante clona ese repo central y crea su fork.
3. Todo el trabajo del participante ocurre en rama `workshop/<github-user>-<empresa>`.
4. `main` queda protegido: sin push directo, solo PR.

## Paso A (solo admin, una vez)

```powershell
cd C:\dev
git clone https://github.com/tinocoh/gh-copilot-workshop-vs.git
cd gh-copilot-workshop-vs
$ORG="<ORG_CLIENTE>"
gh auth login
gh auth status
gh repo create "$ORG/gh-copilot-workshop-vs" --internal
git remote rename origin upstream
git remote add origin https://github.com/<ORG_CLIENTE>/gh-copilot-workshop-vs.git
git push -u origin --all
git push origin --tags
gh repo view "$ORG/gh-copilot-workshop-vs"
```

Configurar además en el repo central:

1. Branch protection para `main` (sin push directo, merge por PR).
2. Permisos para participantes según política del cliente.
3. Copilot in the cloud + cloud agent + GitHub Actions habilitados.

## Paso B (cada participante)

```powershell
cd C:\dev
gh auth login
gh auth status
$ORG="<ORG_CLIENTE>"
$USER="<github-user>"
git clone https://github.com/$ORG/gh-copilot-workshop-vs.git
cd gh-copilot-workshop-vs
gh repo fork $ORG/gh-copilot-workshop-vs --clone=false
git remote rename origin upstream
git remote add origin https://github.com/$USER/gh-copilot-workshop-vs.git
git remote set-url --push upstream no_push
git checkout -b workshop/<github-user>-<empresa>
git remote -v
git branch --show-current
cd eCommApp
npm install
```

### Visual Studio (equivalente)

1. **Clone a repository** desde la URL central de la org (`https://github.com/<ORG_CLIENTE>/gh-copilot-workshop-vs.git`).
2. En terminal integrada, ejecutar la secuencia de fork/remotes/rama del **Paso B**.
3. Destino local en `C:\dev`.
4. Abrir proyecto y continuar con los labs.

## Si tu empresa restringe fork de participante

Usar fallback en repo central (sin fork personal):

1. Crear rama local `workshop/<github-user>-<empresa>`.
2. Push de la rama al repo central.
3. Abrir PR al `main` protegido.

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
