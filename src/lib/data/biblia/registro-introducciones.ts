import { librosCanonicos } from './registro-capitulos';
import { crearRegistroIntroducciones, type BloqueIntroductorio } from './bloques-introductorios';

const fuentes = import.meta.glob<BloqueIntroductorio>('../introducciones/*.json', { eager: true, import: 'default' });
const registro = crearRegistroIntroducciones(Object.values(fuentes), librosCanonicos);

/** Hecho para los dos lectores (RV1909 y API), sin modificar el texto bíblico. */
export const obtenerIntroduccionesAntesDe = registro.antesDe;
export const obtenerCierresDespuesDe = registro.despuesDe;
