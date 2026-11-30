// Ícones de interface. Traço quadrado e ângulo reto, no mesmo desenho dos
// cantos cortados do site. Logos de marca (GitHub, LinkedIn, WhatsApp) usam o
// desenho oficial de cada uma.

const traco = {
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.9, strokeLinecap: 'square', strokeLinejoin: 'miter',
  'aria-hidden': true, focusable: 'false',
}

export const IcoDownload = () => (
  <svg {...traco}><path d="M12 3v12M6.5 9.5 12 15l5.5-5.5M4 20h16" /></svg>
)
export const IcoExterno = () => (
  <svg {...traco}><path d="M8 5h11v11M19 5 6 18" /></svg>
)
export const IcoCodigo = () => (
  <svg {...traco}><path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" /></svg>
)
export const IcoMais = () => (
  <svg {...traco}><path d="M12 5v14M5 12h14" /></svg>
)
export const IcoMenos = () => (
  <svg {...traco}><path d="M5 12h14" /></svg>
)
export const IcoFechar = () => (
  <svg {...traco}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const IcoSeta = ({ dir = 'dir' }) => (
  <svg {...traco}>{dir === 'dir' ? <path d="M9 5l7 7-7 7" /> : <path d="M15 5l-7 7 7 7" />}</svg>
)
export const IcoEmail = () => (
  <svg {...traco}><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></svg>
)
export const IcoLocal = () => (
  <svg {...traco}><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg>
)

const cheio = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true, focusable: 'false' }

export const IcoGitHub = () => (
  <svg {...cheio}><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
)
export const IcoLinkedIn = () => (
  <svg {...cheio}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
)
export const IcoWhatsApp = () => (
  <svg {...cheio}><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.27-.2-.57-.34M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.42z" /></svg>
)
