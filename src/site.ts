export const routes = { en: '/', es: '/es/' } as const;
export type Language = keyof typeof routes;

export const project = 'https://github.com/codefusion-repo/project-os-v3';
export const docs = {
  product: `${project}#qué-puedes-hacer`,
  install: `${project}#instalar-y-actualizar`,
  setup: `${project}#configuración-inicial`,
  bridge: `${project}#conectar-con-chatgpt`,
  first: `${project}#primera-tarea`,
  memory: `${project}#proyectos-y-memoria`,
  jobs: `${project}#job-monitor`,
  android: `${project}#qa-android-asistido`,
  tools: `${project}#integraciones-y-herramientas`,
  recovery: `${project}#actualización-y-recuperación`,
  help: `${project}#si-algo-falla`,
  methodology: `${project}/blob/main/PROJECT_OS.md`,
  releases: `${project}/releases`,
  support: `${project}/blob/main/SUPPORT.md`,
  security: `${project}/blob/main/SECURITY.md`,
  privacy: `${project}/blob/main/local-bridge/SECURITY.md#privacidad`,
  license: `${project}/blob/main/LICENSE`,
  trademarks: `${project}/blob/main/TRADEMARKS.md`,
};

type Scenario = {
  title: string;
  ask: string;
  result: string;
  link: string;
  url: string;
};

type Content = {
  title: string;
  description: string;
  skip: string;
  nav: [string, string, string];
  language: string;
  category: string;
  headline: [string, string];
  start: string;
  overview: string;
  sample: string;
  monitor: string;
  task: string;
  check: string;
  examples: string;
  intro: string;
  scenarios: Scenario[];
  quickstart: string;
  requirements: string;
  guide: string;
  steps: { title: string; text: string; url: string }[];
  integrations: string;
  groups: { title: string; text: string }[];
  tools: string;
  control: string;
  method: string;
  help: string;
  recovery: string;
  footerLinks: [string, string, string, string, string, string, string];
  independence: string;
  licensing: string;
};

export const content = {
  en: {
    title: 'Luchtar by CodeFusion | Run and verify development tasks on your PC',
    description: 'Set up your tools in Ubuntu on Windows. Connect ChatGPT when you want an agent to run tests, build an app or help investigate a bug on your own machine.',
    skip: 'Skip to content',
    nav: ['Examples', 'Get started', 'Tools'],
    language: 'Language',
    category: 'Windows + WSL2  /  Open source',
    headline: ['Give your agent a task.', 'See what ran.'],
    start: 'Open setup guide (ES)',
    overview: 'Explore examples',
    sample: 'Illustration · Sample projects',
    monitor: 'Check the status and output of each task in the same place.',
    task: 'Run the store tests while the mobile app builds. Keep both local.',
    check: 'What to check',
    examples: 'What would you like to try?',
    intro: 'Open a task to see what to ask for and which evidence to review. The examples are illustrative. The complete guide is in Spanish.',
    scenarios: [
      {
        title: 'Run two projects in parallel',
        ask: 'Test the API while you build the app in a separate repository.',
        result: 'Compare both job IDs, their running times and their results. Independent tasks can overlap. Work that needs the same directory waits.',
        link: 'Understand the queue',
        url: docs.jobs,
      },
      {
        title: 'Carry a decision across repositories',
        ask: 'Find the date format we agreed on for the API before changing the calendar.',
        result: 'The agent can retrieve the same decision and version from the frontend and backend when they share project memory.',
        link: 'Set up project memory',
        url: docs.memory,
      },
      {
        title: 'Reproduce an Android bug',
        ask: 'Record my next attempt. Check whether the score resets after I lose a life.',
        result: 'You play or operate the app on a compatible phone or emulator. Share just that app. Review silent video and time-aligned logs with the agent, including any gaps.',
        link: 'Try assisted QA',
        url: docs.android,
      },
    ],
    quickstart: 'Start on your PC',
    requirements: 'You need Windows with virtualization enabled, WSL2 support, 64-bit PowerShell and internet access. Luchtar can prepare a dedicated Ubuntu environment.',
    guide: 'Read the guide in Spanish',
    steps: [
      { title: 'Prepare your environment', text: 'Review the installation plan and open the terminal menu. Local tools work without ChatGPT.', url: docs.setup },
      { title: 'Connect ChatGPT if needed', text: 'Local Bridge requires a compatible workspace, an OpenAI tunnel and WorkOS. It gives the agent access to the files and sessions of your Ubuntu user.', url: docs.bridge },
      { title: 'Check the first job', text: 'Ask the agent to report its working directory. Match its answer with the output and exit code in Job Monitor.', url: docs.first },
    ],
    integrations: 'Use the tools your project needs',
    groups: [
      { title: 'Code', text: 'Git, GitHub, Codex CLI' },
      { title: 'Build', text: 'Node.js, Flutter, Unity CLI, Android SDK' },
      { title: 'Services', text: 'Supabase, Firebase, Infisical, Sentry' },
      { title: 'Deploy', text: 'Vercel, Cloudflare, Netlify, AWS' },
    ],
    tools: 'Explore integrations',
    control: 'Choose which accounts to connect. Closing the terminal menu keeps granted access active. You can revoke it in Local Bridge.',
    method: 'Project OS guides how the agent plans, tests and reviews a change.',
    help: 'Troubleshooting',
    recovery: 'Update and recover',
    footerLinks: ['User guide (ES)', 'Releases', 'Support', 'Private vulnerability reporting', 'Privacy', 'Apache-2.0', 'Trademark policy'],
    independence: 'Luchtar is an independent CodeFusion project. OpenAI does not sponsor or endorse it.',
    licensing: 'Apache-2.0 covers the software. Brand identities are governed separately.',
  },
  es: {
    title: 'Luchtar by CodeFusion | Ejecuta y comprueba tareas de desarrollo en tu PC',
    description: 'Prepara tus herramientas en Ubuntu desde Windows. Conecta ChatGPT cuando quieras que un agente ejecute pruebas, compile una app o te ayude a investigar un fallo en tu equipo.',
    skip: 'Saltar al contenido',
    nav: ['Ejemplos', 'Cómo empezar', 'Herramientas'],
    language: 'Idioma',
    category: 'Windows + WSL2  /  Código abierto',
    headline: ['Pide una tarea.', 'Comprueba qué se ejecutó.'],
    start: 'Ver instalación',
    overview: 'Explorar ejemplos',
    sample: 'Ilustración · Proyectos de ejemplo',
    monitor: 'Consulta el estado y el resultado de cada tarea en un mismo lugar.',
    task: 'Prueba la tienda mientras compilas la app móvil. Deja todo en local.',
    check: 'Qué comprobar',
    examples: '¿Qué quieres probar?',
    intro: 'Abre un ejemplo para ver qué puedes pedirle al agente y cómo comprobar el resultado.',
    scenarios: [
      {
        title: 'Trabajar en dos proyectos a la vez',
        ask: 'Prueba la API mientras compilas la app en otro repositorio.',
        result: 'Compara los identificadores, los intervalos de ejecución y el resultado de ambos Jobs. Las tareas independientes pueden coincidir. Si necesitan la misma carpeta, una espera.',
        link: 'Entender la cola',
        url: docs.jobs,
      },
      {
        title: 'Retomar una decisión entre repositorios',
        ask: 'Busca el formato de fecha que acordamos para la API antes de cambiar el calendario.',
        result: 'Si el frontend y el backend comparten memoria de proyecto, el agente puede recuperar la misma decisión y su versión desde ambos repositorios.',
        link: 'Configurar la memoria',
        url: docs.memory,
      },
      {
        title: 'Reproducir un fallo en Android',
        ask: 'Graba mi próximo intento. Comprueba si el marcador se reinicia cuando pierdo una vida.',
        result: 'Tú juegas o manejas la app en un teléfono o emulador compatible. Comparte solo esa aplicación. Revisa con el agente el vídeo sin audio, los logs sincronizados y los intervalos sin imagen.',
        link: 'Probar el QA asistido',
        url: docs.android,
      },
    ],
    quickstart: 'Empieza en tu PC',
    requirements: 'Necesitas Windows compatible con WSL2, virtualización activa, PowerShell de 64 bits e Internet. Luchtar puede preparar una Ubuntu dedicada.',
    guide: 'Leer la guía completa',
    steps: [
      { title: 'Prepara tu entorno', text: 'Revisa el plan de instalación y abre el menú de la terminal. Puedes usar las herramientas locales sin ChatGPT.', url: docs.setup },
      { title: 'Conecta ChatGPT si lo necesitas', text: 'Local Bridge requiere un espacio de trabajo compatible, un túnel de OpenAI y WorkOS. Da al agente acceso a los archivos y sesiones del usuario de Ubuntu.', url: docs.bridge },
      { title: 'Comprueba el primer Job', text: 'Pide al agente que indique su carpeta de trabajo. Compara la respuesta con la salida y el código de retorno en Job Monitor.', url: docs.first },
    ],
    integrations: 'Elige las herramientas de tu proyecto',
    groups: [
      { title: 'Código', text: 'Git, GitHub, Codex CLI' },
      { title: 'Compilación', text: 'Node.js, Flutter, Unity CLI, Android SDK' },
      { title: 'Servicios', text: 'Supabase, Firebase, Infisical, Sentry' },
      { title: 'Despliegue', text: 'Vercel, Cloudflare, Netlify, AWS' },
    ],
    tools: 'Ver integraciones',
    control: 'Tú eliges qué cuentas conectar. Cerrar el menú de la terminal mantiene los permisos activos. Puedes retirarlos en Local Bridge.',
    method: 'Project OS guía al agente para planificar, probar y revisar cada cambio.',
    help: 'Resolver problemas',
    recovery: 'Actualizar y recuperar',
    footerLinks: ['Guía de uso', 'Releases', 'Soporte', 'Reporte privado de vulnerabilidades', 'Privacidad', 'Apache-2.0', 'Política de marca'],
    independence: 'Luchtar es un proyecto independiente de CodeFusion. OpenAI no lo patrocina ni lo avala.',
    licensing: 'Apache-2.0 cubre el software. Las identidades de marca se rigen por separado.',
  },
} satisfies Record<Language, Content>;
