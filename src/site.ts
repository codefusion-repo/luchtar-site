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
  jobs: string;
  rows: [string, string];
  note: string;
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
  groups: [string, string, string, string];
  tools: string;
  control: string;
  method: string;
  help: string;
  recovery: string;
  footerLinks: [string, string, string, string, string, string, string];
  independence: string;
  licensing: string;
};

export const tools = [
  'Git, GitHub, Codex CLI',
  'Node.js, Flutter, Unity CLI, Android SDK',
  'Supabase, Firebase, Infisical, Sentry',
  'Vercel, Cloudflare, Netlify, AWS',
];

export const content = {
  en: {
    title: 'Luchtar by CodeFusion | Test and build projects in Ubuntu on Windows',
    description: 'Luchtar sets up a dedicated Ubuntu environment on Windows. Use the terminal or connect ChatGPT to run tests, build apps and review results in one place.',
    skip: 'Skip to content',
    nav: ['Examples', 'Get started', 'Tools'],
    language: 'Language',
    category: 'Windows + WSL2  /  Open source',
    headline: ['Run tests and builds', 'in parallel.'],
    start: 'Install guide (ES)',
    overview: 'See examples',
    note: 'Start without ChatGPT. Luchtar can set up Ubuntu and Git for you.',
    sample: 'Example',
    monitor: 'Track up to seven independent tasks at once with Local Bridge. Each has its own status and output.',
    task: 'Run the store tests while you build the mobile app. Don’t publish anything.',
    rows: ['Store tests', 'Mobile build'],
    jobs: 'How Job Monitor works',
    check: 'What to look for',
    examples: 'What can I ask the agent to do?',
    intro: 'Connect ChatGPT through Local Bridge to try these examples in your projects. The step-by-step guide is in Spanish.',
    scenarios: [
      {
        title: 'Find out why a test failed',
        ask: 'Run the cart tests. Show me which case failed and what it expected. Leave the code unchanged.',
        result: 'Open the job in the monitor to compare the error message and exit code with the agent’s explanation.',
        link: 'Try your first task',
        url: docs.first,
      },
      {
        title: 'Pick up where you left off',
        ask: 'Before changing the calendar, check which date format we agreed on for the API.',
        result: 'With shared project memory, the agent can retrieve a decision saved for the API when you work on the app in a different repository.',
        link: 'Set up project memory',
        url: docs.memory,
      },
      {
        title: 'Replay a bug in an Android app or game',
        ask: 'Record 30 seconds of my game with Luchtar QA. Check the score when I restart the level.',
        result: 'You control the app on a compatible phone or emulator. Share only that app. Review the silent recording alongside time-aligned logs to see what happened and when.',
        link: 'Check Android requirements',
        url: docs.android,
      },
    ],
    quickstart: 'Start in the terminal',
    requirements: 'You need Windows with WSL2 support, virtualization enabled, 64-bit PowerShell and internet access. Luchtar runs your project tasks inside Ubuntu. By default, Ubuntu does not mount Windows drives automatically or launch Windows programs directly.',
    guide: 'Read the guide in Spanish',
    steps: [
      { title: 'Set up Luchtar', text: 'Register the command in PowerShell. Run it to review the setup plan and open the terminal menu.', url: docs.install },
      { title: 'Check your tools', text: 'See which tools Ubuntu can find. Check their versions and add only what your project needs.', url: docs.setup },
      { title: 'Optional · Connect ChatGPT', text: 'Local Bridge needs a compatible workspace, an OpenAI tunnel and WorkOS. Granting access lets the agent use the files, network and sessions available to your Ubuntu user.', url: docs.bridge },
    ],
    integrations: 'Choose the tools for your project',
    groups: ['Code', 'Build', 'Services', 'Deployment'],
    tools: 'Explore integrations',
    control: 'Closing the menu keeps Local Bridge access active. You can revoke it from the console. Results shared with ChatGPT leave your local environment.',
    method: 'How Project OS guides planning, testing and review',
    help: 'Troubleshooting',
    recovery: 'Updates and recovery',
    footerLinks: ['User guide (ES)', 'Releases', 'Support', 'Report a vulnerability', 'Privacy', 'Apache-2.0', 'Trademark policy'],
    independence: 'Luchtar is an independent CodeFusion project. OpenAI does not sponsor or endorse it.',
    licensing: 'Apache-2.0 covers the software. Brand identities are governed separately.',
  },
  es: {
    title: 'Luchtar by CodeFusion | Pruebas y compilaciones en Ubuntu desde Windows',
    description: 'Luchtar configura Ubuntu en Windows para tus proyectos de desarrollo. Usa la terminal o conecta ChatGPT para ejecutar pruebas, compilar apps y revisar resultados en un solo lugar.',
    skip: 'Saltar al contenido',
    nav: ['Ejemplos', 'Cómo empezar', 'Herramientas'],
    language: 'Idioma',
    category: 'Windows + WSL2  /  Código abierto',
    headline: ['Prueba y compila', 'en paralelo.'],
    start: 'Cómo instalar',
    overview: 'Ver ejemplos',
    note: 'Puedes empezar sin ChatGPT. Luchtar prepara Ubuntu y Git por ti.',
    sample: 'Ejemplo',
    monitor: 'Con Local Bridge puedes seguir hasta siete tareas independientes a la vez. Cada una tiene su propio estado y resultado.',
    task: 'Ejecuta las pruebas de la tienda mientras compilas la app móvil. No publiques nada.',
    rows: ['Pruebas de la tienda', 'Compilación móvil'],
    jobs: 'Cómo funciona Job Monitor',
    check: 'Qué comprobar',
    examples: '¿Qué puedo pedirle al agente?',
    intro: 'Conecta ChatGPT mediante Local Bridge para probar estos ejemplos en tus proyectos.',
    scenarios: [
      {
        title: 'Entender por qué falló una prueba',
        ask: 'Ejecuta las pruebas del carrito. Dime qué caso falló y qué resultado se esperaba. Deja el código intacto.',
        result: 'Abre la tarea en el monitor y compara el mensaje de error y el código de salida con la explicación del agente.',
        link: 'Hacer la primera prueba',
        url: docs.first,
      },
      {
        title: 'Retomar una decisión sin volver a explicarla',
        ask: 'Antes de cambiar el calendario, busca el formato de fecha que acordamos para la API.',
        result: 'Con la memoria compartida, el agente puede recuperar una decisión guardada para la API cuando trabajas en la app desde otro repositorio del proyecto.',
        link: 'Configurar la memoria',
        url: docs.memory,
      },
      {
        title: 'Reproducir un fallo en una app o un juego de Android',
        ask: 'Graba 30 segundos de mi partida con Luchtar QA. Revisa el marcador cuando reinicie el nivel.',
        result: 'Tú manejas la app en un teléfono o emulador compatible y compartes solo esa aplicación. Revisa con el agente el vídeo sin audio y los registros sincronizados para identificar qué pasó y cuándo.',
        link: 'Ver los requisitos del QA asistido',
        url: docs.android,
      },
    ],
    quickstart: 'Empieza en la terminal',
    requirements: 'Necesitas Windows compatible con WSL2, virtualización activa, PowerShell de 64 bits e Internet. Las tareas se ejecutan en Ubuntu. Por defecto, Ubuntu no monta automáticamente las unidades de Windows ni ejecuta directamente sus programas.',
    guide: 'Leer la guía completa',
    steps: [
      { title: 'Instala Luchtar', text: 'Registra el comando en PowerShell. Ejecútalo para revisar el plan de instalación y abrir el menú de la terminal.', url: docs.install },
      { title: 'Comprueba tus herramientas', text: 'Consulta qué herramientas encuentra Ubuntu. Verifica sus versiones y añade solo las que necesite tu proyecto.', url: docs.setup },
      { title: 'Opcional · Conecta ChatGPT', text: 'Local Bridge requiere un espacio de trabajo compatible, un túnel de OpenAI y WorkOS. Al conceder acceso, el agente puede usar los archivos, la red y las sesiones disponibles para tu usuario de Ubuntu.', url: docs.bridge },
    ],
    integrations: 'Elige las herramientas de tu proyecto',
    groups: ['Código', 'Compilación', 'Servicios', 'Despliegue'],
    tools: 'Ver integraciones',
    control: 'Cerrar el menú mantiene activo el acceso de Local Bridge. Puedes retirarlo desde la consola. Los resultados que compartas con ChatGPT salen del entorno local.',
    method: 'Cómo planifica, prueba y revisa el agente con Project OS',
    help: 'Resolver problemas',
    recovery: 'Actualizar y recuperar',
    footerLinks: ['Guía de uso', 'Versiones', 'Soporte', 'Informar de una vulnerabilidad', 'Privacidad', 'Apache-2.0', 'Política de marca'],
    independence: 'Luchtar es un proyecto independiente de CodeFusion. OpenAI no lo patrocina ni lo avala.',
    licensing: 'Apache-2.0 cubre el software. Las marcas se rigen por sus propias condiciones.',
  },
} satisfies Record<Language, Content>;
