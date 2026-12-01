// Dados que não mudam com o idioma: links, imagens e tecnologias.
// Os textos de cada projeto ficam em translations.js, pela mesma `id`.

export const LINKS = {
  github:   'https://github.com/SecVergueiro',
  linkedin: 'https://www.linkedin.com/in/isaquevergueiro/',
  email:    'secvergueiro@gmail.com',
  whatsapp: '559299828545',
  telefone: '(92) 99982-8545',
  cv:       '/curriculo-isaque-vergueiro.pdf',
}

const img = (nome) => ({
  src:    `/img/opt/${nome}-800.webp`,
  srcSet: `/img/opt/${nome}-800.webp 800w, /img/opt/${nome}-1600.webp 1600w`,
})

// Projetos em destaque, na ordem em que aparecem. Projeto sem print usa uma
// capa tipográfica (CapaTexto em Projetos.jsx), nunca um print inventado.
export const DESTAQUES = [
  {
    id: 'queimadas-am',
    titulo: 'Queimadas AM',
    capa: { ...img('queimadas-mapa'), largura: 840, altura: 672 },
    imagens: [img('queimadas-mapa'), img('queimadas-am2'), img('queimadas-am')],
    tecnologias: ['Angular', 'TypeScript', 'Signals', 'Vitest'],
    demo: 'https://queimadas-am-sec.vercel.app',
    repo: 'https://github.com/SecVergueiro/queimadas-am-sec',
    ci: 'https://github.com/SecVergueiro/queimadas-am-sec/actions/workflows/ci.yml',
    testes: 'https://github.com/SecVergueiro/queimadas-am-sec/blob/HEAD/src/app/core/csv.spec.ts',
  },
  {
    id: 'frequencia',
    titulo: 'Frequência',
    // Prints do emulador com a grade de exemplo do repositório (30/11/2026).
    capa: { src: '/img/opt/frequencia-capa-800.webp', srcSet: '/img/opt/frequencia-capa-800.webp 800w, /img/opt/frequencia-capa-1600.webp 1600w', largura: 1600, altura: 900 },
    imagens: [1, 2, 3].map(n => ({
      src: `/img/opt/frequencia-${n}-800.webp`,
      srcSet: `/img/opt/frequencia-${n}-800.webp 400w, /img/opt/frequencia-${n}-1600.webp 800w`,
      retrato: true,
    })),
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'],
    demo: null,
    apk: 'https://github.com/SecVergueiro/frequencia-android/releases/download/v0.1.0/frequencia-debug.apk',
    repo: 'https://github.com/SecVergueiro/frequencia-android',
    ci: 'https://github.com/SecVergueiro/frequencia-android/actions/workflows/ci.yml',
    testes: 'https://github.com/SecVergueiro/frequencia-android/tree/HEAD/app/src/test/java/app/frequencia/tracker',
  },
  {
    id: 'smt-pulse',
    titulo: 'SMT Pulse',
    // Prints da aplicação rodando local com dois lotes de exemplo (30/11/2026);
    // o OEE da tela é o calculado pela própria API.
    capa: { ...img('smt-pulse-1'), largura: 1440, altura: 900 },
    imagens: [img('smt-pulse-1'), img('smt-pulse-2'), img('smt-pulse-3')],
    tecnologias: ['Angular', 'NestJS', 'Prisma', 'PostgreSQL', 'Jest', 'Docker'],
    demo: null,
    repo: 'https://github.com/SecVergueiro/smt-pulse',
    ci: 'https://github.com/SecVergueiro/smt-pulse/actions/workflows/ci.yml',
    testes: 'https://github.com/SecVergueiro/smt-pulse/blob/HEAD/apps/api/src/production/production.stage-order.spec.ts',
  },
  {
    id: 'transkriptorsec',
    titulo: 'TranskriptorSec',
    capa: { ...img('transkriptorsec2'), largura: 1280, altura: 900 },
    imagens: [img('transkriptorsec2'), img('transkriptorsec')],
    tecnologias: ['Next.js', 'TypeScript', 'WebGPU', 'Web Worker', 'Prisma'],
    demo: 'https://transkriptorsec.vercel.app',
    repo: 'https://github.com/SecVergueiro/transkriptorsec',
    ci: 'https://github.com/SecVergueiro/transkriptorsec/actions/workflows/ci.yml',
    testes: 'https://github.com/SecVergueiro/transkriptorsec/blob/HEAD/lib/exporters.test.ts',
  },
]

// Projetos próprios sem prova aberta equivalente (repositório privado ou poucos testes):
// aparecem numa lista compacta, sem caixa de prova.
export const OUTROS = [
  {
    id: 'sisvac',
    titulo: 'SISVAC',
    capa: { ...img('sisvacv2_1'), largura: 1869, altura: 936, foco: 'left top', zoom: 1.35 },
    imagens: [img('sisvacv2_1'), img('sisvacv2_2'), img('sisvacv2_0')],
    tecnologias: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Turborepo'],
    demo: 'https://sisvac-cecon-web.vercel.app/auth/login',
    repo: 'https://github.com/SecVergueiro/sisvac-cecon',
  },
  {
    id: 'fitsec',
    titulo: 'FitSec',
    capa: { ...img('fitsec'), largura: 1280, altura: 720, zoom: 1.9, foco: '50% 45%' },
    imagens: [img('fitsec')],
    tecnologias: ['Next.js', 'TypeScript', 'Supabase', 'IndexedDB', 'PWA'],
    // Demo fora do ar (DEPLOYMENT_NOT_FOUND em 30/11/2026) e repositório privado:
    // sem link até um dos dois voltar.
    demo: null,
    repo: null,
  },
]

// Projetos feitos em cursos da Alura. Ficam numa lista compacta, separados dos
// projetos próprios, para não se passarem por trabalho autoral.
export const ESTUDOS = [
  { trilha: 'React',      titulo: 'Meteora',          demo: 'https://meteorasec.vercel.app',                          repo: 'https://github.com/SecVergueiro/meteorasec' },
  { trilha: 'React',      titulo: 'CineTag',          demo: 'https://cinetag-sec.vercel.app',                         repo: 'https://github.com/SecVergueiro/cinetag-sec' },
  { trilha: 'React',      titulo: 'Organo',           demo: 'https://organo-secvversion.vercel.app',                  repo: 'https://github.com/SecVergueiro/organo-secversion' },
  { trilha: 'React',      titulo: 'Space App',        demo: 'https://spaceapp-sec.vercel.app',                        repo: 'https://github.com/SecVergueiro/spaceapp-sec' },
  { trilha: 'Angular',    titulo: 'Memoteca',         demo: 'https://memotecasec-angular.vercel.app/listarPensamento', repo: 'https://github.com/SecVergueiro/memotecasec-angular' },
  { trilha: 'Angular',    titulo: 'Alura Books',      demo: 'https://alurabooksangular.vercel.app/cadastro',          repo: 'https://github.com/SecVergueiro/alurabooksangular' },
  { trilha: 'Angular',    titulo: 'Lista de Compras', demo: 'https://listadecompras-angular.vercel.app',              repo: 'https://github.com/SecVergueiro/listadecomprasAngular' },
  { trilha: 'JavaScript', titulo: 'VidFlow (Node.js)', demo: 'https://vidflow-nodejs-nu.vercel.app',                  repo: 'https://github.com/SecVergueiro/vidflow-nodejs' },
  { trilha: 'JavaScript', titulo: 'CodeConnect',      demo: 'https://codeconnect-await-async.vercel.app',             repo: 'https://github.com/SecVergueiro/codeconnect-await-async' },
  { trilha: 'JavaScript', titulo: 'Fokus',            demo: 'https://fokus-project-a7cl.vercel.app',                   repo: 'https://github.com/SecVergueiro/fokus-project' },
  { trilha: 'JavaScript', titulo: 'LoL Login',        demo: 'https://login-screen-kappa-taupe.vercel.app',            repo: 'https://github.com/SecVergueiro/login-screen' },
]

// Ícones: SVG locais do devicon, pintados por máscara CSS com a cor da marca.
// Item sem `icon` aparece só com o nome.
export const STACK = [
  {
    grupo: 'web',
    itens: [
      { nome: 'TypeScript', icon: 'typescript-plain', cor: '#4a8fe0' },
      { nome: 'React',      icon: 'react-original',   cor: '#61DAFB' },
      { nome: 'Next.js',    icon: 'nextjs-plain',     cor: '#e8e8ee' },
      { nome: 'Angular',    icon: 'angular-plain',    cor: '#f0365b' },
      { nome: 'Node.js',    icon: 'nodejs-plain',     cor: '#6cc24a' },
      { nome: 'NestJS',     icon: 'nestjs-original',  cor: '#f0365b' },
    ],
  },
  {
    grupo: 'android',
    itens: [
      { nome: 'Kotlin',          icon: 'kotlin-plain',         cor: '#b18cff' },
      { nome: 'Jetpack Compose', icon: 'jetpackcompose-plain', cor: '#5f9cf5' },
      { nome: 'Room',            icon: null },
      { nome: 'WorkManager',     icon: null },
    ],
  },
  {
    grupo: 'dados',
    itens: [
      { nome: 'PostgreSQL', icon: 'postgresql-plain', cor: '#7aa2f7' },
      { nome: 'n8n',        icon: 'n8n',              cor: '#ff6d8f' },
      { nome: 'Supabase',   icon: 'supabase-plain',   cor: '#3ECF8E' },
      { nome: 'Prisma',     icon: 'prisma-original',  cor: '#c9d1e0' },
      { nome: 'Vitest',     icon: 'vitest-plain',     cor: '#FCC72B' },
      { nome: 'Playwright', icon: 'playwright-plain', cor: '#5cc260' },
      { nome: 'Docker',     icon: 'docker-plain',     cor: '#4aa8f0' },
      { nome: 'Git',        icon: 'git-plain',        cor: '#F05032' },
    ],
  },
  {
    grupo: 'estudo',
    estudo: true,
    itens: [
      { nome: 'Python',    icon: 'python-plain', cor: '#6aa5d8' },
      { nome: 'Django',    icon: 'django-plain', cor: '#4fc08d' },
      { nome: 'LangChain', icon: null },
      { nome: 'LangGraph', icon: null },
      { nome: 'Flutter',   icon: null },
    ],
  },
]
