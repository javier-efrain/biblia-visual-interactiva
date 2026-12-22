import {renderMarkdown} from './markdown.mjs';

// Formato editorial 2.3; compatible con documentos aprobados de cualquier libro.
// BVI 3.0: encabezados naturales, sin modificar los originales sellados.
function limpiarPresentacion(source){
 // Las exportaciones de Docs pueden desplazar la jerarquía completa. Normalizar
 // únicamente cabeceras de producción y bloques explícitos para la presentación.
 source=source.replace(/^#{2,6} ((?:\*\*)?(?:Contexto|Exégesis|Enseñanza|Devocional)\b[^\n]*\(v\d+(?:\.\d+)*\)[^\n]*)$/m,'# $1');
 if(/^#{3,6} (?:\*\*)?Bloque \d+:/m.test(source)){
  source=source.replace(/^#{3,6} ((?:\*\*)?Bloque \d+:[^\n]*)$/gm,'# $1');
  source=source.replace(/^#{2,6} (\*\*Propuesta de bloques temáticos \(botones BVI\)\*\*[^\n]*)$/gm,'# $1');
 }
 // Un documento versionado de Drive contiene una cabecera de producción, no contenido del lector.
 if(/^# (?:\*\*)?(?:Contexto|Exégesis|Enseñanza|Devocional)\b[^\n]*\(v\d+(?:\.\d+)*\)/i.test(source)){
  const end=source.indexOf('\n'), tail=source.slice(end+1), boundary=tail.search(/^#{1,6} /m);
  const header=boundary<0?tail:tail.slice(0,boundary), body=boundary<0?'':tail.slice(boundary);
  source=source.slice(0,end+1)+header.replace(/^(?:[-+*]\s+)?(?:\*{1,2})?(?:Estudios? (?:consolidados )?en cronología BVI|Pasaje base|Columna vertebral narrativa|Relatos? paralelos?(?: (?:en diálogo|integrado))?|Insumo previo|Archivo(?: proyectado en Drive| en Drive| de referencia)?|Flujo aplicado|Estado(?: de aprobación)?):(?:\*{1,2})?[^\r\n]*(?:\r?\n|$)/gmi,'')+body;
 }
 // El checklist editorial terminal se conserva en el archivo sellado, pero no se publica como contenido.
 const checklist=source.match(/^#{1,6} (?:\*\*)?Autocontrol del manual\b[^\n]*\n/m);
 if(checklist&&!/^#{1,6} /m.test(source.slice(checklist.index+checklist[0].length)))source=source.slice(0,checklist.index);
 // Solo metadatos explícitos de exportaciones editoriales; no altera el original.
 // Metadatos de recepción de Contexto y Exégesis: ocultar solo líneas
 // independientes de la cabecera, jamás el contenido de los apartados.
 if (/^# (?:\*\*)?(?:Contexto|Exégesis)(?:\s|:)/i.test(source)){
  const next=source.indexOf('\n');
  const tail=source.slice(next+1);
  const boundary=tail.search(/^#{1,6} /m);
  const header=boundary<0?tail:tail.slice(0,boundary);
  const body=boundary<0?'':tail.slice(boundary);
  source=source.slice(0,next+1)+header.replace(/^(?:[-+*]\s+)?(?:\*\*)?(?:Pasaje base|Estado de aprobación):(?:\*\*)?[^\r\n]*(?:\r?\n|$)/gmi,'')+body;
 }
 source=source.replace(/^# \*\*(?:Contexto|Enseñanza|Exégesis)[^\n]*\(v\d+(?:\.\d+)*\)[^\n]*\n/gm,'');
 source=source.replace(/^# \*\*Propuesta de bloques temáticos \(botones BVI\)\*\*[^\n]*\n[\s\S]*?(?=^# \*\*Bloque \d+:)/gm,'');
 source=source.replace(/^([^\n]*?)(?:\s*\\?\|\s*)?(?:\*{1,2})?Archivo (?:en Drive|de referencia):[^\n]*$/gmi,(_,prefix)=>/Pasaje base:/i.test(prefix)?prefix.replace(/\s*\\?\|\s*$/,'').replace(/^\*([^*]+)$/,'*$1*'):'');
 return source;
}
function apartadosNaturales(source){
 if(/^## \d+\. /m.test(source)||/\n## Profundización (?:opcional|académica)/.test(source))return [];
 const matches=Array.from(source.matchAll(/^## (.+)$/gm));
 // Google Docs puede exportar bloques editoriales como H1 en negrita.
 const explicitos=Array.from(source.matchAll(/^# (\*\*)?(Bloque \d+: .*?)$/gm));
 const tematicos=Array.from(source.matchAll(/^# (\*\*)?(.+?\([^()\n]+\d+:\d+(?:[–-]\d+)?\)(?:\*\*)?)$/gm));
 // Docs también exporta los títulos de varios apartados temáticos como H1, sin numeración ni cita.
 const h1=Array.from(source.matchAll(/^# (.+)$/gm));
 const tematicosSinReferencia=h1.length>1&&!source.slice(0,h1[0].index).trim()&&h1.every(m=>!/^(?:Contexto|Exégesis|Enseñanza|Devocional|Autocontrol|Propuesta de bloques|\d+[\\.]?)/i.test(m[1].replace(/^\*\*|\*\*$/g,'')))?h1:[];
 const bloques=explicitos.length?explicitos:matches.length?matches:tematicos.length>1?tematicos:tematicosSinReferencia;
 return bloques.map((m,i)=>({id:'apartado-'+(i+1),label:(m[2]??m[1]).replace(/^\*\*|\*\*$/g,'').replace(/\\([.)#])/g,'$1'),start:m.index,end:bloques[i+1]?.index??source.length}));
}
export function seccionesEditorial(source){
 source=limpiarPresentacion(source);
 const naturales=apartadosNaturales(source);if(naturales.length)return naturales.map(({id,label})=>({id,label,reference:undefined,paragraphs:[],editorialId:undefined}));
 const main=source.split(/\n## Profundización (?:opcional|académica)(?:[^\n]*)\n/)[0];
 const sections=Array.from(main.matchAll(/^## (\d+)\. (.+)$/gm),m=>({id:'seccion-'+m[1],label:m[2],reference:undefined,paragraphs:[],editorialId:undefined}));
 if(/\n## Profundización (?:opcional|académica)/.test(source)) sections.push({id:'seccion-fuentes',label:'Fuentes',reference:undefined,paragraphs:[],editorialId:undefined});
 if(!/\n## Profundización (?:opcional|académica)/.test(source) && /^## Fuentes de referencia$/m.test(source)) sections.push({id:'seccion-bibliografia',label:'Fuentes',reference:undefined,paragraphs:[],editorialId:undefined});
 return sections;
}
export function renderEditorial(source, selected, tablas='tabla'){
 source=limpiarPresentacion(source);
 const naturales=apartadosNaturales(source);
 if(naturales.length&&selected?.startsWith('apartado-')){
  const i=naturales.findIndex(x=>x.id===selected);if(i<0)return '';
  const x=naturales[i];const intro=i===0?source.slice(0,x.start).replace(/^# .+\n/,''):'';
  let contenido=source.slice(x.start,x.end).replace(/^#{1,2} .+\n/,'');
  // Dentro de un bloque explícito, Docs exporta subtítulos como H1 también.
  // El título del bloque ya está en el visor; los internos son un nivel inferior.
  if(/^Bloque \d+:/i.test(x.label))contenido=contenido.replace(/^# (.+)$/gm,'## $1');
  return renderMarkdown(intro+contenido);
 }
 const [main, optional] = source.split(/\n## Profundización (?:opcional|académica)(?:[^\n]*)\n/);
 const parts = (optional ?? main).split(/\n## (?:\d+\. )?Fuentes\n/);
 const bibliography = parts[1] ?? '';
 const refs = new Map();
 for(const line of bibliography.split('\n')){
  const m=line.match(/^(\d+)\. (.+)$/);
  if(m){if(refs.has(m[1])) throw Error('Fuente duplicada: '+m[1]);refs.set(m[1],renderMarkdown(m[2]));}
 }
 const separateBibliography = !optional && /^## Fuentes de referencia$/m.test(main);
 const readingMain = separateBibliography ? main.split(/^## Fuentes de referencia$/m)[0] : main;
 const sections=readingMain.split(/(?=^## \d+\. )/m);
 const sectionId=section=>section.match(/^## (\d+)\. /)?.[1];
 const digits='⁰¹²³⁴⁵⁶⁷⁸⁹';
 const cite = html => html.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, token=>{
  const n=Array.from(token,c=>digits.indexOf(c)).join('');
  if(!refs.has(n)) throw Error('Referencia sin fuente: '+n);
  return '<sup><button type="button" class="cita-editorial" popovertarget="bvi-fuente-'+n+'" aria-label="Consultar fuente '+n+'">'+token+'</button></sup>';
 });
 let body;
 if(optional !== undefined){
  const notes=parts[0].split('\n').filter(l=>l.startsWith('- '));
  body=sections.map((section,i)=>{
   const note=sectionId(section) ? (notes.find(l=>l.match(/^- (\d+)\. /)?.[1]===sectionId(section)) ?? notes.filter(l=>!/^\- \d+\. /.test(l))[i-1]) : undefined;
   if(selected && selected!=='seccion-'+sectionId(section)) return '';
   return cite(renderMarkdown(selected?section.replace(/^## .+\n/,''):section))+(note?'<aside class="profundizacion-editorial"><strong class="nota-titulo">Profundización académica</strong>'+cite(renderMarkdown(note.replace(/^- (?:\d+\. )?/,'')))+'</aside>':'');
  }).join('\n');
 }else if(selected){const n=Number(selected.replace('seccion-',''));const section=sections.find(section=>Number(sectionId(section))===n)??'';const intro=n===1?sections[0].replace(/^# .+\n/,''):'';body=selected==='seccion-bibliografia'?renderMarkdown(main.split(/^## Fuentes de referencia$/m)[1]??''):cite(renderMarkdown(intro+section.replace(/^## .+\n/,'')));}else body=cite(renderMarkdown(parts[0]));
 if(bibliography && (!selected || selected==='seccion-fuentes' || (optional===undefined && selected===seccionesEditorial(source).find(s=>s.label==='Fuentes')?.id))) body+='<h4>Fuentes</h4>'+renderMarkdown(bibliography);
 for(const [n,html] of refs) body+='<div class="fuente-editorial" id="bvi-fuente-'+n+'" popover><strong>Fuente '+n+'</strong>'+html+'<button type="button" popovertarget="bvi-fuente-'+n+'" popovertargetaction="hide">Cerrar</button></div>';
 if(tablas!=='tarjetas') return body;
 return body.replace(/<table><thead><tr>(.*?)<\/tr><\/thead><tbody>(.*?)<\/tbody><\/table>/gs,(_,head,rows)=>{const labels=Array.from(head.matchAll(/<th[^>]*>(.*?)<\/th>/gs),m=>m[1]);return '<div class="tarjetas-tabla" role="list">'+Array.from(rows.matchAll(/<tr>(.*?)<\/tr>/gs),m=>'<div class="fila-tabla" role="listitem">'+Array.from(m[1].matchAll(/<td>(.*?)<\/td>/gs),(c,i)=>'<div class="celda-tabla"><span class="etiqueta-tabla">'+labels[i]+'</span><div>'+c[1]+'</div></div>').join('')+'</div>').join('')+'</div>';});
}
