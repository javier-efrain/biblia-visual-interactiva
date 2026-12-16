// Una entrega declara solo los textos aprobados; el orden sigue siendo canónico.
export const rolesEditoriales = Object.freeze({
  contexto: 'contexto',
  exegesis: 'central',
  ensenanza: 'ensenanza',
  devocional: 'devocional'
});

export function ordenarRoles(roles) {
  if (!Array.isArray(roles) || !roles.length) throw Error('Se requiere al menos un texto editorial');
  if (roles.some(role => !Object.hasOwn(rolesEditoriales, role))) throw Error('Rol editorial desconocido');
  if (new Set(roles).size !== roles.length) throw Error('Rol editorial duplicado');
  return Object.keys(rolesEditoriales).filter(role => roles.includes(role));
}

export function rolesDelPaquete(paquete) {
  if (!Array.isArray(paquete.textos)) throw Error('Manifiesto de textos inválido');
  return ordenarRoles(paquete.textos.map(texto => texto?.role));
}

export function rolesDeImagen(roles, rve) {
  return ['banner', ...roles, ...rve.map((_, i) => 'rve-' + String(i + 1).padStart(2, '0'))];
}

export function tarjetasDelRol(descriptor, role) {
  if (!Object.hasOwn(rolesEditoriales, role)) return [];
  return (descriptor[rolesEditoriales[role]] ?? []).filter(tarjeta => tarjeta.type === role);
}
