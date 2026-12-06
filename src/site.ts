export const routes = { en: '/', es: '/es/' } as const;
export type Language = keyof typeof routes;

export const project = 'https://github.com/codefusion-repo/project-os-v3';
export const docs = {
  install: `${project}#instalar-y-actualizar`,
  product: `${project}/blob/main/docs/PRODUCT.md`,
  bridge: `${project}/blob/main/local-bridge/README.md`,
  deployment: `${project}/blob/main/local-bridge/WEB-DEPLOYMENT.md`,
  methodology: `${project}/blob/main/PROJECT_OS.md`,
  releases: `${project}/releases`,
  support: `${project}/blob/main/SUPPORT.md`,
  security: `${project}/blob/main/SECURITY.md`,
  license: `${project}/blob/main/LICENSE`,
  trademarks: `${project}/blob/main/TRADEMARKS.md`,
};

type Item = { title: string; text: string };
type Content = {
  title: string;
  description: string;
  skip: string;
  nav: [string, string, string];
  language: string;
  category: string;
  headline: [string, string];
  tagline: string;
  start: string;
  overview: string;
  architecture: string;
  local: string;
  remote: string;
  browser: string;
  tui: string;
  runtime: string;
  codex: string;
  localNote: string;
  remoteNote: string;
  benefitsTitle: string;
  benefits: [Item, Item, Item, Item];
  quickstart: string;
  steps: [Item, Item, Item];
  installDocs: string;
  bridgeDocs: string;
  integrations: string;
  integrationIntro: string;
  integrationGroups: [Item, Item, Item, Item];
  netlify: string;
  deploymentDocs: string;
  control: Item;
  footerLinks: [string, string, string, string, string, string];
  independence: string;
  licensing: string;
};

export const content = {
  en: {
    title: 'Luchtar by CodeFusion | Your engineering stack. Powered by ChatGPT.',
    description: 'Set up your own WSL2 engineering environment. Connect native tools and execute versioned workflows with evidence through Local Bridge.',
    skip: 'Skip to content',
    nav: ['Overview', 'Quickstart', 'Integrations'],
    language: 'Language',
    category: 'The open-source engineering layer for ChatGPT.',
    headline: ['Your engineering stack.', 'Powered by ChatGPT.'],
    tagline: 'Your agents. On your rails.',
    start: 'Get started',
    overview: 'Explore the setup',
    architecture: 'Execution paths',
    local: 'Local execution',
    remote: 'Independent remote path',
    browser: 'ChatGPT',
    tui: 'Admin TUI',
    runtime: 'Your WSL2 environment',
    codex: 'Codex CLI · optional',
    localNote: 'The TUI configures tools. Authenticated Local Bridge runs authorized commands as your WSL user.',
    remoteNote: 'ChatGPT can work on GitHub through the connector with native permissions, even when Local Bridge is disconnected.',
    benefitsTitle: 'Bring your own engineering environment',
    benefits: [
      { title: 'Administrative TUI', text: 'Set up tools in a dedicated WSL2 environment, check their status and follow local Jobs from the terminal.' },
      { title: 'Authenticated Local Bridge', text: 'Run authorized work from ChatGPT in your WSL terminal and retain Job evidence locally.' },
      { title: 'Native tools', text: 'Use official connectors and CLIs with the accounts and permissions you configure.' },
      { title: 'Versioned methodology', text: 'Tie work to issues, branches, reviews and checks, with evidence that can be traced to a Git revision.' },
    ],
    quickstart: 'Get started on WSL2',
    steps: [
      { title: 'Prepare Ubuntu', text: 'Use a dedicated Ubuntu WSL2 instance with systemd, Git and Python 3.12 with venv. Work as a non-privileged user.' },
      { title: 'Install a reviewed revision', text: 'Clone the canonical Project OS v3 repository in the Linux filesystem. Review the installer and verify the exact main SHA and its checks before installing from the README.' },
      { title: 'Open the TUI', text: 'Run the CLI below and configure the tools you need. For local execution from ChatGPT, follow the Bridge guide and verify the authenticated connection.' },
    ],
    installDocs: 'Official installation guide',
    bridgeDocs: 'Local Bridge docs',
    integrations: 'Integrations and toolchains',
    integrationIntro: 'Configure the tools you need in the TUI. Access and availability depend on each provider and account.',
    integrationGroups: [
      { title: 'Source and agents', text: 'GitHub · Codex CLI (optional)' },
      { title: 'Secrets and hosting', text: 'Infisical · Vercel · Cloudflare (Wrangler) · Firebase Hosting' },
      { title: 'Data and delivery', text: 'Supabase · Resend · Google Drive' },
      { title: 'Toolchains', text: 'Node.js / npm · Flutter / Dart · Android SDK / Gradle' },
    ],
    netlify: 'Netlify uses a personal access token (PAT) stored in Infisical and retrieved through Universal Auth.',
    deploymentDocs: 'Web deployment docs',
    control: { title: 'Control stays with your accounts', text: 'Local commands run with your WSL user permissions. Connected services apply their own access controls, limits and quotas. Review the scope before authorizing work.' },
    footerLinks: ['Product docs', 'Releases', 'Support', 'Private vulnerability reporting', 'Apache-2.0', 'Trademark policy'],
    independence: 'Luchtar is an independent CodeFusion project. OpenAI does not sponsor or endorse it.',
    licensing: 'Apache-2.0 covers the software. Brand identities are governed separately.',
  },
  es: {
    title: 'Luchtar by CodeFusion | Tu entorno de ingeniería. Impulsado por ChatGPT.',
    description: 'Configura tu propio entorno de ingeniería en WSL2. Conecta herramientas nativas y ejecuta flujos de trabajo versionados con evidencia a través de Local Bridge.',
    skip: 'Saltar al contenido',
    nav: ['Descripción', 'Inicio rápido', 'Integraciones'],
    language: 'Idioma',
    category: 'La capa de ingeniería de código abierto para ChatGPT.',
    headline: ['Tu entorno de ingeniería.', 'Impulsado por ChatGPT.'],
    tagline: 'Tus agentes. En tus carriles.',
    start: 'Empezar',
    overview: 'Ver cómo funciona',
    architecture: 'Vías de ejecución',
    local: 'Ejecución local',
    remote: 'Vía remota independiente',
    browser: 'ChatGPT',
    tui: 'TUI administrativa',
    runtime: 'Tu entorno WSL2',
    codex: 'Codex CLI · opcional',
    localNote: 'La TUI configura las herramientas. Local Bridge autentica la conexión y ejecuta los comandos autorizados con tu usuario de WSL.',
    remoteNote: 'ChatGPT puede trabajar en GitHub mediante el conector con permisos nativos, incluso con Local Bridge desconectado.',
    benefitsTitle: 'Usa tu propio entorno de ingeniería',
    benefits: [
      { title: 'TUI administrativa', text: 'Configura herramientas en un entorno WSL2 dedicado, comprueba su estado y sigue los Jobs locales desde el terminal.' },
      { title: 'Local Bridge autenticado', text: 'Ejecuta trabajo autorizado desde ChatGPT en tu terminal WSL y conserva localmente la evidencia de los Jobs.' },
      { title: 'Herramientas nativas', text: 'Usa conectores y CLI oficiales con las cuentas y los permisos que configures.' },
      { title: 'Metodología versionada', text: 'Vincula el trabajo a issues, ramas, revisiones y comprobaciones, con evidencia rastreable hasta una revisión de Git.' },
    ],
    quickstart: 'Empieza con WSL2',
    steps: [
      { title: 'Prepara Ubuntu', text: 'Usa una instancia dedicada de Ubuntu WSL2 con systemd, Git y Python 3.12 con venv. Trabaja con un usuario sin privilegios.' },
      { title: 'Instala una revisión verificada', text: 'Clona el repositorio canónico de Project OS v3 en el sistema de archivos de Linux. Revisa el instalador y verifica el SHA exacto de main y sus comprobaciones antes de instalar siguiendo el README.' },
      { title: 'Abre la TUI', text: 'Ejecuta la CLI indicada abajo y configura las herramientas que necesites. Para ejecutar localmente desde ChatGPT, sigue la guía de Bridge y verifica la conexión autenticada.' },
    ],
    installDocs: 'Guía oficial de instalación',
    bridgeDocs: 'Documentación de Local Bridge',
    integrations: 'Integraciones y toolchains',
    integrationIntro: 'Configura en la TUI las herramientas que necesites. El acceso y la disponibilidad dependen de cada proveedor y cuenta.',
    integrationGroups: [
      { title: 'Código y agentes', text: 'GitHub · Codex CLI (opcional)' },
      { title: 'Secretos y hosting', text: 'Infisical · Vercel · Cloudflare (Wrangler) · Firebase Hosting' },
      { title: 'Datos y entrega', text: 'Supabase · Resend · Google Drive' },
      { title: 'Toolchains', text: 'Node.js / npm · Flutter / Dart · Android SDK / Gradle' },
    ],
    netlify: 'Netlify usa un token de acceso personal (PAT) guardado en Infisical y recuperado mediante Universal Auth.',
    deploymentDocs: 'Documentación de despliegue web',
    control: { title: 'El control sigue en tus cuentas', text: 'Los comandos locales se ejecutan con los permisos de tu usuario de WSL. Cada servicio conectado aplica sus propios controles de acceso, límites y cuotas. Revisa el alcance antes de autorizar el trabajo.' },
    footerLinks: ['Documentación del producto', 'Releases', 'Soporte', 'Reporte privado de vulnerabilidades', 'Apache-2.0', 'Política de marca'],
    independence: 'Luchtar es un proyecto independiente de CodeFusion. OpenAI no lo patrocina ni lo avala.',
    licensing: 'Apache-2.0 cubre el software. Las identidades de marca se rigen por separado.',
  },
} satisfies Record<Language, Content>;
