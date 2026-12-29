import type { EstudioCompartido, TarjetaRecurso } from './registro-capitulos';

/** Una ubicación editorial no es un versículo nuevo ni una división narrativa. */
export type AnclaIntroductoria = {
  book: string;
  chapter: number;
  beforeVerse: number;
  orden?: number;
};
export type EstadoIntroduccion = 'aprobado' | 'demostracion';
export type BloqueIntroductorio = EstudioCompartido & {
  estado: EstadoIntroduccion;
  referencia: string;
  anclas: AnclaIntroductoria[];
};
export type ModoIntroduccion = 'Lectura' | 'Estudio' | 'Devocional';

type Entrada = { bloque: BloqueIntroductorio; orden: number };
const clave = (book: string, chapter: number, verse: number) => `${book}:${chapter}:${verse}`;
const tieneTexto = (s: unknown): s is string => typeof s === 'string' && s.trim().length > 0;
const enteroPositivo = (n: number) => Number.isSafeInteger(n) && n > 0;

export function visibleEnModo(bloque: BloqueIntroductorio, modo: ModoIntroduccion): boolean {
  if (modo === 'Lectura') return false;
  if (modo === 'Devocional') return !!bloque.devocional?.length;
  return !!(bloque.contexto?.length || bloque.central?.length || bloque.ensenanza?.length);
}

/** Indexación independiente del registro de capítulos; sirve también si no hay divisiones. */
export function crearRegistroIntroducciones(
  fuentes: Iterable<BloqueIntroductorio>,
  librosCanonicos: readonly string[]
) {
  const canon = new Set(librosCanonicos);
  const registro = new Map<string, Entrada[]>();
  const ids = new Set<string>();
  const tarjetasIds = new Set<string>();
  for (const bloque of fuentes) {
    if (!tieneTexto(bloque.id) || ids.has(bloque.id)) throw Error('Introducción duplicada o sin ID: ' + bloque.id);
    ids.add(bloque.id);
    if (!tieneTexto(bloque.title) || !tieneTexto(bloque.referencia) ||
        !['aprobado', 'demostracion'].includes(bloque.estado)) {
      throw Error('Metadatos de introducción inválidos: ' + bloque.id);
    }
    if (bloque.bannerConTitulo === true && !tieneTexto(bloque.bannerImage)) {
      throw Error('Banner introductorio con título sin imagen: ' + bloque.id);
    }
    const grupos: [TarjetaRecurso[] | undefined, string[]][] = [
      [bloque.contexto, ['contexto']],
      [bloque.central, ['exegesis', 'rve']],
      [bloque.ensenanza, ['ensenanza']],
      [bloque.devocional, ['devocional']]
    ];
    let cantidad = 0;
    for (const [tarjetas, tipos] of grupos) {
      if (tarjetas === undefined) continue;
      if (!Array.isArray(tarjetas)) throw Error('Grupo de recursos inválido: ' + bloque.id);
      for (const tarjeta of tarjetas) {
        if (!tieneTexto(tarjeta.id) || !tieneTexto(tarjeta.title) || !tipos.includes(tarjeta.type) ||
            tarjetasIds.has(tarjeta.id)) throw Error('Tarjeta introductoria inválida o duplicada: ' + tarjeta.id);
        if (tarjeta.type === 'rve' && !tieneTexto(tarjeta.visual?.src)) {
          throw Error('RVE introductorio sin imagen: ' + tarjeta.id);
        }
        tarjetasIds.add(tarjeta.id);
        cantidad++;
      }
    }
    if (!cantidad) throw Error('Introducción sin recursos: ' + bloque.id);
    if (!Array.isArray(bloque.anclas) || !bloque.anclas.length) throw Error('Introducción sin anclas: ' + bloque.id);
    const anclas = new Set<string>();
    for (const ancla of bloque.anclas) {
      const orden = ancla.orden ?? 0;
      if (!canon.has(ancla.book) || !enteroPositivo(ancla.chapter) || !enteroPositivo(ancla.beforeVerse) ||
          !Number.isSafeInteger(orden) || orden < 0) {
        throw Error('Ancla introductoria inválida: ' + bloque.id);
      }
      const id = clave(ancla.book, ancla.chapter, ancla.beforeVerse);
      if (anclas.has(id)) throw Error('Ancla introductoria duplicada: ' + bloque.id + ' ' + id);
      anclas.add(id);
      const entradas = registro.get(id) ?? [];
      entradas.push({ bloque, orden });
      registro.set(id, entradas);
    }
  }
  for (const entradas of registro.values()) {
    entradas.sort((a, b) => a.orden - b.orden || a.bloque.id.localeCompare(b.bloque.id));
  }
  return {
    antesDe(book: string, chapter: number, verse: number, esLaboratorio: boolean, modo: ModoIntroduccion) {
      if (modo === 'Lectura') return [];
      return (registro.get(clave(book, chapter, verse)) ?? [])
        .filter(({ bloque }) => (bloque.estado === 'aprobado' || esLaboratorio) && visibleEnModo(bloque, modo))
        .map(({ bloque }) => bloque);
    }
  };
}
