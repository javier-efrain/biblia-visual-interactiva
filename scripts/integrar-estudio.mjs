import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import { ordenarRoles, rolesDelPaquete, rolesDeImagen, rolesEditoriales } from './roles-editoriales.mjs';
import { seccionesEditorial } from '../src/lib/editorial/formato.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const json=o=>JSON.stringify(o,null,2)+'\n';
const fail=m=>{throw Error(m)};
const slug=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const str=s=>typeof s==='string'&&s.trim().length>0;
const file=process.argv[2];if(!file)fail('Uso: npm run estudio:integrar -- paquete.json [--aplicar]');
const p=read(file), id=p.id;
if(!slug(id)||!str(p.title)||p.aprobado!==true||!Array.isArray(p.pasajes)||!p.pasajes.length||!Array.isArray(p.rve))fail('Paquete inválido o sin aprobación');
const dir='contenido-editorial/compartidos/'+id, img='static/images/estudios/'+id, url='/biblia-visual-interactiva/images/estudios/'+id+'/';
const changes=new Map(), put=(f,o)=>changes.set(f,json(o));
const png=n=>{const a=fs.readFileSync(img+'/'+n+'.png');if(a.length<24||a.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')fail('PNG inválido: '+n)};
const soloTexto=p.soloTexto===true;
const manifest=p.imagenes;
if(soloTexto&&((manifest!==undefined&&(!Array.isArray(manifest)||manifest.length))||p.rve.length))fail('Paquete textual no admite imágenes ni RVE declarados');
// Los paquetes directos anteriores no traían textos: los títulos identifican sus roles.
const kinds=p.textos===undefined?ordenarRoles(Object.keys(p.titulos??{})):rolesDelPaquete(p);
if(Object.keys(p.titulos??{}).some(k=>!kinds.includes(k)))fail('Título sin texto aprobado');
const modern=p.formatoImagen==='webp95';
if(p.formatoImagen!==undefined&&!modern)fail('Formato de imagen desconocido');
const expected=rolesDeImagen(kinds,p.rve);
if(!soloTexto&&modern&&(!Array.isArray(manifest)||manifest.length!==expected.length||new Set(manifest.map(x=>x.role)).size!==expected.length))fail('Manifiesto de imágenes incompleto');
const image=n=>{if(!modern){png(n);return n.startsWith('rve-')?'png':'webp'}const a=fs.readFileSync(img+'/'+n+'.webp'),m=manifest.find(x=>x.role===n);if(a.length<30||a.toString('ascii',0,4)!=='RIFF'||a.toString('ascii',8,12)!=='WEBP'||a.readUInt32LE(4)!==a.length-8)fail('WebP inválido: '+n);if(!m||m.bytes!==a.length||m.sha256!==createHash('sha256').update(a).digest('hex'))fail('Integridad WebP incorrecta: '+n);return 'webp'};
if(!soloTexto)image('banner');
const cards={}, recursos=[];
for(const k of kinds){
 if(!str(p.titulos?.[k]))fail('Título faltante: '+k);
 if(!soloTexto)image(k);
 const a=fs.readFileSync(dir+'/'+k+'.md'),markdown=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(a);
 if(!markdown.trim())fail('Texto vacío: '+k);
 const sha256=createHash('sha256').update(a).digest('hex'),t=p.textos?.find(t=>t.role===k);
 if(t&&(t.sha256!==sha256||t.markdown!==markdown))fail('Original distinto del aprobado: '+k);
 const rid=id+'-'+k;
 recursos.push({id:rid,archivo:k+'.md',navegacion:['contexto','exegesis'].includes(k)&&seccionesEditorial(markdown).length>0,tablas:'tabla',estado:'aprobado',sha256});
 cards[k]={id:rid,title:p.titulos[k],type:k,...(!soloTexto?{image:url+k+'.webp'}:{})};
}
const rv=p.rve.map((v,i)=>{const n='rve-'+String(i+1).padStart(2,'0');const ext=image(n);if(!str(v.title)||!str(v.description)||!str(v.reference))fail('RVE incompleto: '+n);return {id:id+'-'+n,title:v.title,type:'rve',image:url+n+'.'+ext,visual:{src:url+n+'.'+ext,alt:v.title+'. '+v.description,description:v.description,reference:v.reference}}});
put(dir+'/formato23.json',{version:'2.3',versionEditorial:'3.0',versionVisual:'3.0',recursos});
put('src/lib/data/estudios-compartidos/'+id+'.json',{id,title:p.title,...(!soloTexto?{bannerImage:'images/estudios/'+id+'/banner.webp'}:{}),...Object.fromEntries(kinds.filter(k=>k!=='exegesis').map(k=>[rolesEditoriales[k],[cards[k]]])),...(cards.exegesis||rv.length?{central:[...(cards.exegesis?[cards.exegesis]:[]),...rv]}:{})});
const books={MAT:'mateo',MRK:'marcos',LUK:'lucas',JHN:'juan'};
for(const v of p.pasajes){if(!books[v.book]||![v.chapter,v.startVerse,v.endVerse].every(x=>Number.isInteger(x)&&x>0)||v.endVerse<v.startVerse)fail('Pasaje inválido (piloto evangelios)');const f='src/lib/data/divisiones/'+books[v.book]+'-'+v.chapter+'.json';const d=changes.has(f)?JSON.parse(changes.get(f)):fs.existsSync(f)?read(f):{book:v.book,chapter:v.chapter,sections:[]};if(d.book!==v.book||d.chapter!==v.chapter)fail('Capítulo incompatible');const existing=d.sections.find(s=>s.startVerse===v.startVerse&&s.endVerse===v.endVerse);if(existing){if(existing.estudioId!==id)fail('División existente requiere revisión: '+f);continue}if(d.sections.some(s=>s.startVerse<=v.endVerse&&s.endVerse>=v.startVerse))fail('Solapamiento: '+f);d.sections.push({id:v.book.toLowerCase()+'-'+v.chapter+'-'+id+'-'+v.startVerse,startVerse:v.startVerse,endVerse:v.endVerse,title:p.title,estudioId:id,afterVerse:Math.floor((v.startVerse+v.endVerse)/2)});d.sections.sort((a,b)=>a.startVerse-b.startVerse);put(f,d)}
for(const [f,c] of changes){if(fs.existsSync(f)&&f.includes('/compartidos/')&&fs.readFileSync(f,'utf8')!==c)fail('No sobrescribir estudio aprobado: '+f);if(fs.existsSync(f)&&f.includes('/estudios-compartidos/')&&fs.readFileSync(f,'utf8')!==c)fail('Descriptor existente: '+f)}
console.log([...changes.keys()].join('\n'));
if(process.argv.includes('--aplicar')){const backup=new Map([...changes.keys()].map(f=>[f,fs.existsSync(f)?fs.readFileSync(f):null]));for(const f of ['src/lib/data/editorial-generado/originales.json','src/lib/data/editorial-generado/revisiones.json'])backup.set(f,fs.existsSync(f)?fs.readFileSync(f):null);try{for(const [f,c] of changes){fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c)}execFileSync(process.execPath,['scripts/editorial.mjs'],{stdio:'inherit'});execFileSync(process.execPath,['scripts/editorial.mjs','--check'],{stdio:'inherit'})}catch(e){for(const [f,c] of backup){if(c===null)fs.rmSync(f,{force:true});else fs.writeFileSync(f,c)}throw e}}else console.log('Simulación: no se modificaron archivos');
