/**
 * Fotos de Unsplash (hotlink al CDN). Cada entrada es el ID de la foto en images.unsplash.com.
 * Si una foto no carga, el componente Foto muestra la ilustración de respaldo.
 */
export const FOTOS = {
  hero: '1755868679500-7090fb0aeec8',
  historia: '1517686469429-8bdb88b9f907',
  torta: '1535254973040-607b474cb50d',
  'masa-madre': '1775591648306-9d1889c0b019',
  focaccia: '1593629718888-9009c55e6cad',
  centeno: '1551888761-382cd30b5da6',
  medialunas: '1623334044303-241021148842',
  budin: '1534353875273-b5887cc1abf5',
  pastafrola: '1535920527002-b35e96722eb9',
  galletas: '1631311253861-52eaf0337adb',
  scones: '1756998534739-fd0a8db5448c',
  tarta: '1725350719796-b9a4a60d8d6d',
} as const;

export type FotoId = keyof typeof FOTOS;

const CDN = 'https://images.unsplash.com/photo-';

/** Arma la URL recortada al tamaño pedido. Devuelve null si el ID no existe. */
export function urlFoto(id: string, w: number, h: number): string | null {
  if (!Object.prototype.hasOwnProperty.call(FOTOS, id)) return null;
  const ancho = Math.max(1, Math.round(w));
  const alto = Math.max(1, Math.round(h));
  return `${CDN}${FOTOS[id as FotoId]}?w=${ancho}&h=${alto}&fit=crop&q=75&fm=jpg`;
}

/** srcset con densidad 1x y 2x para pantallas retina. */
export function srcsetFoto(id: string, w: number, h: number): string | null {
  const x1 = urlFoto(id, w, h);
  const x2 = urlFoto(id, w * 2, h * 2);
  return x1 && x2 ? `${x1} 1x, ${x2} 2x` : null;
}
