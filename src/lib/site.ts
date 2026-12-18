// Nombre provisional de la biblioteca: se cambia aquí y en ningún otro sitio.
export const BIBLIOTECA = 'Recetario IA';

export const SECCIONES: Record<string, string> = {
  empezar: 'Empezar',
  evidencia: 'Buscar y verificar evidencia',
  articulos: 'Leer y resumir artículos',
  escribir: 'Escribir',
  docencia: 'Docencia',
  'salud-publica': 'Salud pública y vacunas',
  agentes: 'Agentes',
};

// Pendiente de confirmar con Gonzalo: TikTok, YouTube y LinkedIn.
export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/gonzalosanchezpreventiva/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@gonzalosanchezpreventiva' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/@gonzalosanchezpreventiva' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/' },
];

export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

export const fecha = (d?: Date) =>
  d ? d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
