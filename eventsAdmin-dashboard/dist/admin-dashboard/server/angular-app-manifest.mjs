
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/reset-password"
  },
  {
    "renderMode": 2,
    "route": "/forgot-password"
  },
  {
    "renderMode": 2,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5555, hash: '827067d668917aada9f3b147c1bcdf4b7b28b193913b90aab2444f8dfe133496', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1055, hash: 'fe44e653bcf4d67dc7028c630fe6131523f188316c5b2568b65857f19c61e3d1', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'dashboard/index.html': {size: 309, hash: '3983a94f489cd8ff89c7da9a885dc0188f9ba5d058c8809d15bf19728249e5e8', text: () => import('./assets-chunks/dashboard_index_html.mjs').then(m => m.default)},
    'reset-password/index.html': {size: 16011, hash: '55d86be332df334a5b77e8a5e28c699de995d5d1ff780cfd14d689e7c5ea43d1', text: () => import('./assets-chunks/reset-password_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 16192, hash: '917fdbe2faeb8f8f50f69d72fac240165023c4dfdbf7cfbb16463ae10071bb14', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'forgot-password/index.html': {size: 15088, hash: '3d9710ee020fe8fce141285e1dd39545a1448ebd2a0841ac4b2b5063185341a6', text: () => import('./assets-chunks/forgot-password_index_html.mjs').then(m => m.default)},
    'index.html': {size: 16192, hash: '917fdbe2faeb8f8f50f69d72fac240165023c4dfdbf7cfbb16463ae10071bb14', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-HNG57FGL.css': {size: 425937, hash: 'f2aB7JdEMIA', text: () => import('./assets-chunks/styles-HNG57FGL_css.mjs').then(m => m.default)}
  },
};
