import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTOS } from '../data/site';
import { FOTOS, srcsetFoto, urlFoto } from './fotos';

const publico = new URL('../../public/', import.meta.url);
const enPublico = (url: string) => new URL(url.replace(/^\/(harina-y-flor\/)?/, ''), publico);

describe('fotos', () => {
  it('cada producto de la carta tiene foto', () => {
    for (const p of PRODUCTOS) expect(FOTOS).toHaveProperty(p.id);
  });

  it('las fotos se sirven desde el repo, no desde un CDN', () => {
    const u = urlFoto('hero', 520, 620)!;
    expect(u).not.toMatch(/^https?:/);
    expect(u.endsWith('fotos/hero-520x620.webp')).toBe(true);
  });

  it('cada foto existe en 1x y 2x', () => {
    const faltan = Object.entries(FOTOS).flatMap(([id, [w, h]]) =>
      [urlFoto(id, w, h)!, urlFoto(id, w, h, 2)!].filter((u) => !existsSync(enPublico(u))),
    );
    expect(faltan).toEqual([]);
  });

  it('devuelve null para ids desconocidos (incluso heredados de Object) o tamaños no generados', () => {
    expect(urlFoto('no-existe', 10, 10)).toBeNull();
    expect(urlFoto('toString', 10, 10)).toBeNull();
    expect(urlFoto('hero', 800, 900)).toBeNull();
    expect(srcsetFoto('no-existe', 10, 10)).toBeNull();
  });

  it('srcset incluye 1x y 2x', () => {
    const s = srcsetFoto('torta', 360, 440)!;
    expect(s).toContain('torta-360x440.webp 1x');
    expect(s).toMatch(/torta-360x440@2x\.webp 2x$/);
  });
});
