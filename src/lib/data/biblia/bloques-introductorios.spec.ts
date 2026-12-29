import { describe, expect, it } from 'vitest';
import { crearRegistroIntroducciones, visibleEnModo, type BloqueIntroductorio } from './bloques-introductorios';
import { librosCanonicos, obtenerCapituloBVI } from './registro-capitulos';
import { obtenerIntroduccionesAntesDe } from './registro-introducciones';

const crear = (id = 'unidad', variantes: Partial<BloqueIntroductorio> = {}): BloqueIntroductorio => ({
  id, title: 'Una unidad temática', referencia: 'Referencia general', estado: 'aprobado',
  anclas: [{ book: 'MAT', chapter: 5, beforeVerse: 1 }, { book: 'LUK', chapter: 6, beforeVerse: 20 }],
  contexto: [{ id: id + '-contexto', title: 'Contexto', type: 'contexto', paragraphs: ['Texto de prueba'] }],
  ...variantes
});

describe('Bloques editoriales introductorios', () => {
  it('reutiliza una sola fuente antes del primer versículo y en medio de otro capítulo', () => {
    const unidad = crear();
    const registro = crearRegistroIntroducciones([unidad], librosCanonicos);
    expect(registro.antesDe('MAT', 5, 1, false, 'Estudio')).toEqual([unidad]);
    expect(registro.antesDe('LUK', 6, 20, false, 'Estudio')[0]).toBe(unidad);
    expect(registro.antesDe('LUK', 6, 19, true, 'Estudio')).toHaveLength(0);
    expect(registro.antesDe('MAT', 5, 0, true, 'Estudio')).toHaveLength(0);
    expect(registro.antesDe('MAT', 6, 1, true, 'Estudio')).toHaveLength(0);
  });
  it('admite los 66 libros, incluso capítulos sin divisiones registradas', () => {
    const unidad = crear('biblia', { anclas: librosCanonicos.map(book => ({ book, chapter: 1, beforeVerse: 1 })) });
    const registro = crearRegistroIntroducciones([unidad], librosCanonicos);
    for (const book of librosCanonicos) expect(registro.antesDe(book, 1, 1, false, 'Estudio')[0]).toBe(unidad);
  });
  it('permite distintas introducciones en el mismo punto y un orden explícito', () => {
    const exterior = crear('etapa', { anclas: [{ book: 'MAT', chapter: 5, beforeVerse: 1, orden: 0 }] });
    const interior = crear('subetapa', { anclas: [{ book: 'MAT', chapter: 5, beforeVerse: 1, orden: 10 }] });
    expect(crearRegistroIntroducciones([interior, exterior], librosCanonicos).antesDe('MAT', 5, 1, false, 'Estudio')).toEqual([exterior, interior]);
  });
  it('no duplica el texto bíblico ni modifica las divisiones y estudios existentes', () => {
    const antes = JSON.stringify(obtenerCapituloBVI('MAT', 4));
    const registro = crearRegistroIntroducciones([crear()], librosCanonicos);
    registro.antesDe('MAT', 5, 1, false, 'Estudio');
    expect(JSON.stringify(obtenerCapituloBVI('MAT', 4))).toBe(antes);
    expect(obtenerCapituloBVI('MAT', 4)?.sections.some(s => s.estudioId === 'tentacion-de-jesus')).toBe(true);
  });
  it('respeta modos de lectura, recursos opcionales y entorno de laboratorio', () => {
    const unidad = crear('todo', { estado: 'demostracion',
      central: [
        { id: 'todo-exegesis', type: 'exegesis', title: 'Exégesis' },
        { id: 'todo-rve', type: 'rve', title: 'RVE', visual: { src: 'rve.webp', alt: 'RVE' } }
      ],
      ensenanza: [{ id: 'todo-ensenanza', type: 'ensenanza', title: 'Enseñanza' }],
      devocional: [{ id: 'todo-devocional', type: 'devocional', title: 'Devocional' }]
    });
    const soloDevocional = crear('solo-dev', { contexto: [], devocional: [{ id: 'solo-dev-card', type: 'devocional', title: 'Devocional' }] });
    const registro = crearRegistroIntroducciones([unidad, soloDevocional], librosCanonicos);
    expect(registro.antesDe('MAT', 5, 1, true, 'Lectura')).toEqual([]);
    expect(registro.antesDe('MAT', 5, 1, false, 'Estudio')).toEqual([]);
    expect(registro.antesDe('MAT', 5, 1, true, 'Estudio')).toEqual([unidad]);
    expect(registro.antesDe('MAT', 5, 1, false, 'Devocional')).toEqual([soloDevocional]);
    expect(registro.antesDe('MAT', 5, 1, true, 'Devocional')).toContain(unidad);
    expect(visibleEnModo(crear(), 'Devocional')).toBe(false);
  });
  it('rechaza versículos artificiales, documentos vacíos y anclas duplicadas', () => {
    const invalida = (beforeVerse: number) => crear('x', { anclas: [{ book: 'MAT', chapter: 5, beforeVerse }] });
    for (const verse of [0, -1, 1.5]) expect(() => crearRegistroIntroducciones([invalida(verse)], librosCanonicos)).toThrow('Ancla introductoria inválida');
    expect(() => crearRegistroIntroducciones([crear('x', { anclas: [{ book: 'NO', chapter: 5, beforeVerse: 1 }] })], librosCanonicos)).toThrow('Ancla introductoria inválida');
    expect(() => crearRegistroIntroducciones([crear('x', { anclas: [{ book: 'MAT', chapter: 0, beforeVerse: 1 }] })], librosCanonicos)).toThrow('Ancla introductoria inválida');
    expect(() => crearRegistroIntroducciones([crear('x', { anclas: [] })], librosCanonicos)).toThrow('Introducción sin anclas');
    expect(() => crearRegistroIntroducciones([crear('x', { contexto: [] })], librosCanonicos)).toThrow('Introducción sin recursos');
    const ancla = { book: 'MAT', chapter: 5, beforeVerse: 1 };
    expect(() => crearRegistroIntroducciones([crear('x', { anclas: [ancla, ancla] })], librosCanonicos)).toThrow('Ancla introductoria duplicada');
    expect(() => crearRegistroIntroducciones([crear(), crear()], librosCanonicos)).toThrow('Introducción duplicada');
    expect(() => crearRegistroIntroducciones([crear('x', { central: [{ id: 'x-rve', type: 'rve', title: 'Pendiente' }] })], librosCanonicos)).toThrow('RVE introductorio sin imagen');
  });
  it('descubre automáticamente el piloto y comparte recursos; no lo presenta como aprobado', () => {
    const mateo = obtenerIntroduccionesAntesDe('MAT', 5, 1, true, 'Estudio');
    const lucas = obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Estudio');
    expect(mateo).toHaveLength(1);
    expect(lucas[0]).toBe(mateo[0]);
    expect(mateo[0].estado).toBe('demostracion');
    expect(mateo[0].central?.map(t => t.type)).toEqual(['exegesis', 'rve']);
    expect(obtenerIntroduccionesAntesDe('MAT', 5, 1, false, 'Estudio')).toEqual([]);
    expect(obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Lectura')).toEqual([]);
    expect(obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Devocional')[0].devocional?.[0].type).toBe('devocional');
  });
});
