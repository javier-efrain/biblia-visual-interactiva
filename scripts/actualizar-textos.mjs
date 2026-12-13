import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {renderEditorial,seccionesEditorial} from '../src/lib/editorial/formato.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const json=o=>JSON.stringify(o,null,2)+'\n';
const fail=m=>{throw Error(m)};
const [file,...args]=process.argv.slice(2);
if(!file||args.some(x=>x!=='--aplicar'))fail('Uso: estudio:actualizar -- paquete.json [--aplicar]');
const p=read(file),id=p.id;
if(p.versionPaquete!==1||p.aprobado!==true||p.actualizarTexto!==true||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id??'')||!Array.isArray(p.textos)||!p.textos.length||p.imagenes?.length||p.rve?.length)fail('Paquete de actualización inválido');
const roles={contexto:'contexto',exegesis:'central',ensenanza:'ensenanza',devocional:'devocional'};
const dir='contenido-editorial/compartidos/'+id,descriptor='src/lib/data/estudios-compartidos/'+id+'.json',d=read(descriptor);
if(d.id!==id)fail('Descriptor incompatible');
const manifests=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?manifests(path.join(dir,e.name)):e.name==='formato23.json'?[path.join(dir,e.name)]:[]);
const configs=new Map(manifests(dir).map(f=>[f,read(f)])),changes=new Map(),seen=new Set();
for(const t of p.textos){
 if(!Object.hasOwn(roles,t.role)||seen.has(t.role)||typeof t.markdown!=='string'||!t.markdown.trim()||hash(t.markdown)!==t.sha256)fail('Texto inválido: '+t.role);
 seen.add(t.role);
 const cards=(d[roles[t.role]]??[]).filter(c=>c.type===t.role);
 if(cards.length!==1)fail('Tarjeta ambigua: '+t.role);
 const card=cards[0],matches=[...configs].flatMap(([f,m])=>m.recursos.filter(e=>e.id===card.id).map(e=>({f,m,e})));
 if(matches.length!==1)fail('Original activo ambiguo o inexistente: '+card.id);
 const {f,m,e}=matches[0],target=path.resolve(path.dirname(f),e.archivo);
 if(!target.startsWith(path.resolve(dir)+path.sep)||e.estado!=='aprobado'||hash(fs.readFileSync(target))!==e.sha256)fail('Original activo inválido: '+card.id);
 if(t.sha256Anterior!==e.sha256)fail('Sello anterior no coincide: '+card.id);
 const sections=seccionesEditorial(t.markdown);
 renderEditorial(t.markdown,undefined,e.tablas);
 if(e.navegacion&&(!sections.length||new Set(sections.map(s=>s.id)).size!==sections.length))fail('Apartados inválidos: '+card.id);
 for(const s of sections)if(!renderEditorial(t.markdown,s.id,e.tablas).trim())fail('Apartado vacío: '+s.id);
 if(changes.has(target))fail('Original compartido ambiguo');
 changes.set(target,t.markdown);e.sha256=t.sha256;changes.set(f,json(m));
 // Los descriptores históricos conservan sus datos de respaldo; el visor del laboratorio usa el original activo.
 console.log(t.role+': '+card.id+' → '+target+' ('+sections.length+' apartados)');
}
if(!args.includes('--aplicar')){console.log('Simulación: sin cambios');process.exit(0)}
const generated=['src/lib/data/editorial-generado/originales.json','src/lib/data/editorial-generado/revisiones.json'];
const backup=new Map([...changes.keys(),...generated].map(f=>[f,fs.existsSync(f)?fs.readFileSync(f):null]));
try{for(const [f,c] of changes)fs.writeFileSync(f,c);for(const a of [[],['--check']])execFileSync(process.execPath,['scripts/editorial.mjs',...a],{stdio:'inherit'});}
catch(e){for(const [f,c] of backup){if(c===null)fs.rmSync(f,{force:true});else fs.writeFileSync(f,c)}throw e}
