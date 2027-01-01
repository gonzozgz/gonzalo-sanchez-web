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

// Enlace del formulario de Brevo (sibforms.com). Vacío: el alta llega por correo.
export const LISTA = '';

export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/gonzalosanchezpreventiva/' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/gonsanchezg/' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/channel/UCPJ2q3YraXXJOz_QK-LIqGg' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@gonzalosanchezpreventiva' },
];

// Código de GoatCounter (la parte «xxx» de xxx.goatcounter.com). Vacío: la web no mide nada.
export const CONTADOR = '';

export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

export const fecha = (d?: Date) =>
  d ? d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
