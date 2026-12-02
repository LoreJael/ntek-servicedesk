import { describe, it, expect } from 'vitest';
import { escaparHTML } from '../js/seguridad.js';
import { buscarGrupo, obtenerTipoArchivo } from '../js/reglas-adjuntos.js';
import { obtenerPagina } from '../js/paginacion.js';

describe('escaparHTML', () => {
  it('convierte las etiquetas HTML en texto inofensivo', () => {
    expect(escaparHTML('<script>alert(1)</script>'))
      .toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('escapa las comillas y el signo &', () => {
    expect(escaparHTML(`"Tom & 'Ana'"`))
      .toBe('&quot;Tom &amp; &#39;Ana&#39;&quot;');
  });

  it('devuelve texto vacío si recibe null o undefined', () => {
    expect(escaparHTML(null)).toBe('');
    expect(escaparHTML(undefined)).toBe('');
  });

  it('mantiene tildes, ñ, signos y emoji', () => {
    const texto = 'Señal débil en la sucursal ¿pueden revisar? 😊';

    expect(escaparHTML(texto)).toBe(texto);
  });
});

describe('Reglas de adjuntos', () => {
  it('clasifica cada tipo permitido en su grupo', () => {
    expect(buscarGrupo('image/png')).toBe('imagen');
    expect(buscarGrupo('application/pdf')).toBe('pdf');
    expect(buscarGrupo('text/markdown')).toBe('markdown');
  });

  it('devuelve null para un tipo no permitido', () => {
    expect(buscarGrupo('text/plain')).toBeNull();
  });

  it('reconoce un archivo .md sin tipo como Markdown', () => {
    const archivo = { name: 'notas.MD', type: '' };

    expect(obtenerTipoArchivo(archivo)).toBe('text/markdown');
  });
});

describe('Paginación', () => {
  it('entrega 10 elementos en la primera página y el resto en la segunda', () => {
    const lista = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

    expect(obtenerPagina(lista, 1)).toHaveLength(10);
    expect(obtenerPagina(lista, 2)).toEqual([11, 12, 13, 14, 15]);
  });

  it('test que falla a propósito para comprobar Render', () => {
    expect(obtenerPagina([1, 2, 3], 1)).toHaveLength(99);
  });
  
});

