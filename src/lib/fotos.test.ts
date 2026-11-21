import { describe, expect, it } from 'vitest';
import { PRODUCTOS } from '../data/site';
import { FOTOS, srcsetFoto, urlFoto } from './fotos';

describe('fotos', () => {
  it('cada producto de la carta tiene foto', () => {
    for (const p of PRODUCTOS) expect(FOTOS).toHaveProperty(p.id);
  });

  it('arma la URL con el recorte pedido', () => {
    const u = urlFoto('hero', 800, 900)!;
    expect(u.startsWith('https://images.unsplash.com/photo-')).toBe(true);
    expect(u).toContain('w=800&h=900&fit=crop');
  });

  it('redondea y evita tamaños inválidos', () => {
    expect(urlFoto('hero', 0, -5)).toContain('w=1&h=1');
    expect(urlFoto('hero', 99.6, 50.2)).toContain('w=100&h=50');
  });

  it('devuelve null para ids desconocidos, incluso heredados de Object', () => {
    expect(urlFoto('no-existe', 10, 10)).toBeNull();
    expect(urlFoto('toString', 10, 10)).toBeNull();
    expect(srcsetFoto('no-existe', 10, 10)).toBeNull();
  });

  it('srcset incluye 1x y 2x', () => {
    const s = srcsetFoto('torta', 300, 300)!;
    expect(s).toContain('w=300&h=300');
    expect(s).toContain('w=600&h=600');
    expect(s).toMatch(/ 1x, .* 2x$/);
  });
});
