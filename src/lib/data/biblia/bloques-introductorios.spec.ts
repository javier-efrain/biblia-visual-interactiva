import { describe, expect, it } from 'vitest';
import { crearRegistroIntroducciones, visibleEnModo, type BloqueIntroductorio } from './bloques-introductorios';
import { librosCanonicos, obtenerCapituloBVI } from './registro-capitulos';
import { obtenerIntroduccionesAntesDe, obtenerCierresDespuesDe } from './registro-introducciones';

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
  it('descubre una sola introducción aprobada y comparte sus textos y visuales entre ambos evangelios', () => {
    const mateo = obtenerIntroduccionesAntesDe('MAT', 5, 1, true, 'Estudio');
    const lucas = obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Estudio');
    expect(mateo).toHaveLength(1);
    expect(lucas[0]).toBe(mateo[0]);
    expect(mateo[0].id).toBe('sermon-monte-apertura');
    expect(mateo[0].estado).toBe('aprobado');
    expect(mateo[0].contexto?.map(t => t.id)).toEqual(['sermon-monte-apertura-contexto']);
    expect(mateo[0].central?.[0].id).toBe('sermon-monte-apertura-exegesis');
    expect(mateo[0].ensenanza?.map(t => t.id)).toEqual(['sermon-monte-apertura-ensenanza']);
    expect(mateo[0].central?.map(t => t.type)).toEqual(['exegesis', 'rve', 'rve', 'rve', 'rve', 'rve']);
    const rves = mateo[0].central?.filter(t => t.type === 'rve') ?? [];
    expect(rves.map(t => t.id)).toEqual(Array.from({ length: 5 }, (_, i) => 'sermon-monte-introduccion-demo-rve-0' + (i + 1)));
    for (const [i, tarjeta] of rves.entries()) {
      expect(tarjeta.image).toBe('/biblia-visual-interactiva/images/estudios/sermon-del-monte/rve-0' + (i + 1) + '.webp');
      expect(tarjeta.visual?.src).toBe(tarjeta.image);
      expect(tarjeta.visual?.reference).toBeTruthy();
    }
    expect(mateo[0].bannerImage).toContain('banner-apertura.webp');
    expect(mateo[0].bannerConTitulo).toBe(true);
    expect(lucas.map(b => b.id)).toEqual(['sermon-monte-apertura', 'sermon-monte-bienaventuranzas-demo']);
    expect(obtenerIntroduccionesAntesDe('MAT', 5, 1, false, 'Estudio')).toEqual([mateo[0]]);
    expect(obtenerIntroduccionesAntesDe('LUK', 6, 20, false, 'Estudio')).toEqual([mateo[0]]);
    expect(obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Lectura')).toEqual([]);
    expect(obtenerIntroduccionesAntesDe('MAT', 5, 1, true, 'Devocional')).toEqual([]);
  });
  it('admite anclas de cierre después del versículo real, incluso al final del capítulo', () => {
    const cierre = crear('cierre', { contexto: [], soloBanner: true,
      anclas: [{ book: 'MAT', chapter: 7, afterVerse: 29 }, { book: 'LUK', chapter: 6, afterVerse: 49 }] });
    const registro = crearRegistroIntroducciones([cierre], librosCanonicos);
    expect(registro.despuesDe('MAT', 7, 29, false, 'Estudio')).toEqual([cierre]);
    expect(registro.despuesDe('LUK', 6, 49, false, 'Devocional')[0]).toBe(cierre);
    expect(registro.antesDe('MAT', 7, 29, false, 'Estudio')).toEqual([]);
    expect(registro.despuesDe('MAT', 7, 28, true, 'Estudio')).toEqual([]);
    expect(registro.despuesDe('MAT', 7, 29, true, 'Lectura')).toEqual([]);
  });
  it('admite cierres universales con tarjetas opcionales separados de las aperturas', () => {
    const unidad = crear('cierre-general', { anclas: librosCanonicos.map(book => ({ book, chapter: 1, afterVerse: 1 })) });
    const apertura = crear('apertura-general', { anclas: [{ book: 'MAT', chapter: 1, beforeVerse: 1 }] });
    const registro = crearRegistroIntroducciones([unidad, apertura], librosCanonicos);
    for (const book of librosCanonicos) expect(registro.despuesDe(book, 1, 1, false, 'Estudio')[0]).toBe(unidad);
    expect(registro.antesDe('MAT', 1, 1, false, 'Estudio')).toEqual([apertura]);
  });
  it('valida anclas mutuamente excluyentes y no permite marcadores vacíos implícitos', () => {
    const invalidas = [
      { book: 'MAT', chapter: 5, beforeVerse: 1, afterVerse: 1 },
      { book: 'MAT', chapter: 5 },
      { book: 'MAT', chapter: 5, afterVerse: 0 }
    ] as unknown as BloqueIntroductorio['anclas'];
    for (const ancla of invalidas) expect(() => crearRegistroIntroducciones([crear('x', { anclas: [ancla] })], librosCanonicos)).toThrow('Ancla introductoria inválida');
    expect(() => crearRegistroIntroducciones([crear('x', { soloBanner: true })], librosCanonicos)).toThrow('Bloque solo banner con recursos');
    const ancla = { book: 'MAT', chapter: 7, afterVerse: 29 };
    expect(() => crearRegistroIntroducciones([crear('x', { anclas: [ancla, ancla] })], librosCanonicos)).toThrow('Ancla introductoria duplicada');
  });
  it('muestra los tres banners del piloto en orden y mantiene las demostraciones fuera de la versión oficial', () => {
    const bienaventuranzas = obtenerIntroduccionesAntesDe('MAT', 5, 3, true, 'Estudio')[0];
    expect(bienaventuranzas.bannerImage).toContain('banner-bienaventuranzas.webp');
    expect(bienaventuranzas.soloBanner).toBe(true);
    expect(obtenerIntroduccionesAntesDe('LUK', 6, 20, true, 'Estudio')[1]).toBe(bienaventuranzas);
    const cierre = obtenerCierresDespuesDe('MAT', 7, 29, true, 'Estudio')[0];
    expect(cierre.bannerImage).toContain('banner-cierre.webp');
    expect(cierre.bannerConTitulo).toBe(true);
    expect(obtenerCierresDespuesDe('LUK', 6, 49, true, 'Estudio')[0]).toBe(cierre);
    expect(obtenerCierresDespuesDe('MAT', 7, 29, false, 'Estudio')).toEqual([]);
    expect(obtenerCierresDespuesDe('LUK', 6, 49, true, 'Lectura')).toEqual([]);
    expect(obtenerIntroduccionesAntesDe('MAT', 5, 3, false, 'Estudio')).toEqual([]);
  });
});
