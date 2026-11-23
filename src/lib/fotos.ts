/**
 * Fotos de Unsplash descargadas en public/fotos (WebP): no dependen de un servicio externo para verse.
 * Cada foto existe en los tamaños que usa el sitio (TAMANOS), en 1x y 2x.
 * Si una foto no carga igual, el componente Foto muestra la ilustración de respaldo.
 */
export const FOTOS = {
  hero: [520, 620],
  historia: [420, 420],
  torta: [360, 440],
  'masa-madre': [72, 72],
  focaccia: [72, 72],
  centeno: [72, 72],
  medialunas: [72, 72],
  budin: [72, 72],
  pastafrola: [72, 72],
  galletas: [72, 72],
  scones: [72, 72],
  tarta: [72, 72],
} as const satisfies Record<string, readonly [number, number]>;

export type FotoId = keyof typeof FOTOS;

function base(): string {
  const b = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
  return b.endsWith('/') ? b : `${b}/`;
}

/**
 * Ruta de la foto en el tamaño pedido. Devuelve null si el ID no existe o si ese tamaño no fue generado
 * (así un tamaño nuevo en un componente se detecta en el test en lugar de quedar una imagen rota).
 */
export function urlFoto(id: string, w: number, h: number, densidad: 1 | 2 = 1): string | null {
  if (!Object.prototype.hasOwnProperty.call(FOTOS, id)) return null;
  const [fw, fh] = FOTOS[id as FotoId];
  if (Math.round(w) !== fw || Math.round(h) !== fh) return null;
  return `${base()}fotos/${id}-${fw}x${fh}${densidad === 2 ? '@2x' : ''}.webp`;
}

/** srcset con densidad 1x y 2x para pantallas retina. */
export function srcsetFoto(id: string, w: number, h: number): string | null {
  const x1 = urlFoto(id, w, h);
  const x2 = urlFoto(id, w, h, 2);
  return x1 && x2 ? `${x1} 1x, ${x2} 2x` : null;
}
