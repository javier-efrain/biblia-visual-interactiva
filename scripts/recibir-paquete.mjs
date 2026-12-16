import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
import { rolesDelPaquete, rolesDeImagen } from './roles-editoriales.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),hash=a=>createHash('sha256').update(a).digest('hex'),fail=m=>{throw Error(m)},slug=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const [file,...args]=process.argv.slice(2);if(!file||args.some(x=>x!=='--aplicar'))fail('Uso: estudio:recibir -- paquete.json [--aplicar]');
const p=read(file);if(p.actualizarTexto===true){execFileSync(process.execPath,['scripts/actualizar-textos.mjs',file,...args],{stdio:'inherit'});process.exit(0)}if(p.soloVisual===true){execFileSync(process.execPath,['scripts/integrar-visuales.mjs',file,...args],{stdio:'inherit'});process.exit(0)}
const id=p.id,kinds=rolesDelPaquete(p);if(p.versionPaquete!==1||p.aprobado!==true||!slug(id)||(p.soloTexto!==true&&!slug(p.lote))||!Array.isArray(p.rve)||(p.soloTexto!==true&&!p.rve.length)||p.rve.length>40)fail('Paquete inválido');
if(p.soloTexto===true&&p.rve.length)fail('Paquete textual sin RVE');
const base='docs/pruebas-transferencia/cargador/'+p.lote+'/',m=p.soloTexto===true?{id:p.lote,files:[]}:read(base+'imagenes.json'),roles=p.soloTexto===true?[]:rolesDeImagen(kinds,p.rve);
if(m.id!==p.lote||!Array.isArray(m.files)||m.files.length!==roles.length||!Array.isArray(p.imagenes)||p.imagenes.length!==roles.length)fail('Manifiestos incompletos');
const dest='static/images/estudios/'+id,dir='contenido-editorial/compartidos/'+id,descriptor='src/lib/data/estudios-compartidos/'+id+'.json';
if([dest,dir,descriptor].some(x=>fs.existsSync(x)))fail('Destino existente: no se sobrescribe');
const images=roles.map(role=>{const src=base+role+'.webp',a=fs.readFileSync(src),f=m.files.find(x=>x.path===src),approved=p.imagenes.find(x=>x.role===role);if(!f||!approved||f.bytes!==a.length||approved.bytes!==a.length||f.sha256!==hash(a)||approved.sha256!==hash(a))fail('Integridad imagen: '+role);execFileSync('webpinfo',['-quiet',src]);return {role,bytes:a.length,sha256:hash(a),a}});
const texts=kinds.map(role=>{const t=p.textos.find(x=>x.role===role);if(!t||typeof t.markdown!=='string'||!t.markdown.trim()||hash(Buffer.from(t.markdown))!==t.sha256)fail('Integridad texto: '+role);return t});
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bvi-paquete-'));let created=false;
try{if(roles.length)fs.mkdirSync(dest,{recursive:true});created=true;fs.mkdirSync(dir,{recursive:true});for(const x of images)fs.writeFileSync(dest+'/'+x.role+'.webp',x.a);for(const x of texts)fs.writeFileSync(dir+'/'+x.role+'.md',x.markdown);
const input=path.join(tmp,'integrar.json');fs.writeFileSync(input,JSON.stringify({...p,formatoImagen:'webp95',imagenes:images.map(({a,...x})=>x)}));execFileSync(process.execPath,['scripts/integrar-estudio.mjs',input,...args],{stdio:'inherit'});console.log('Paquete verificado: '+id);
}catch(e){if(created){fs.rmSync(dest,{recursive:true,force:true});fs.rmSync(dir,{recursive:true,force:true})}throw e}finally{if(created&&!args.includes('--aplicar')){fs.rmSync(dest,{recursive:true,force:true});fs.rmSync(dir,{recursive:true,force:true})}fs.rmSync(tmp,{recursive:true,force:true})}
