
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/MillwayCondoRentals/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/MillwayCondoRentals"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 854, hash: '7a897d012c8b2a18ceaff9c70c90429b404dcf0852a9e86abac1b87b33db4b7d', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 977, hash: '6f10021f602737f4998a63148c7bde58fa50f7c5622a865c6c36a38e0bfde892', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 22098, hash: '0a73b985bc3107550b5eb39e0a8046e43566742cff530cae9a5d27e247e2b966', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-X2PLQQOB.css': {size: 2085, hash: 'Prc0ETZ5lww', text: () => import('./assets-chunks/styles-X2PLQQOB_css.mjs').then(m => m.default)}
  },
};
