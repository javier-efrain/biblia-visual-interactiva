import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import { ordenarRoles, tarjetasDelRol } from './roles-editoriales.mjs';
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const hash=a=>createHash('sha256').update(a).digest('hex');
const fail=m=>{throw Error(m)};
const [file,...args]=process.argv.slice(2);
if(!file||args.some(x=>x!=='--aplicar'))fail('Uso: integrar-visuales paquete.json [--aplicar]');
const p=read(file),id=p.id;
if(p.soloVisual!==true||p.aprobado!==true||p.versionPaquete!==1||p.formatoImagen!=='webp95'||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id??'')||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.lote??'')||!Array.isArray(p.imagenes)||!p.imagenes.length||p.textos!==undefined)fail('Paquete visual inválido');
if(p.bannerConTitulo!==undefined&&(p.bannerConTitulo!==true||!p.imagenes.some(i=>i.role==='banner')))fail('Título incrustado requiere banner visual');
const descriptor='src/lib/data/estudios-compartidos/'+id+'.json',d=read(descriptor);
if(d.id!==id)fail('Descriptor incompatible');
const dir='contenido-editorial/compartidos/'+id+'/',manifest=read(dir+'formato23.json');
const kinds=ordenarRoles(manifest.recursos.map(e=>e.id.startsWith(id+'-')?e.id.slice(id.length+1):undefined));
for(const k of kinds){
 const e=manifest.recursos.find(x=>x.id===id+'-'+k);
 const [card,...extra]=tarjetasDelRol(d,k);
 if(!card||card.id!==e.id||extra.length||e.archivo!==k+'.md'||e.estado!=='aprobado'||hash(fs.readFileSync(dir+e.archivo))!==e.sha256)fail('Original editorial alterado o sin tarjeta: '+k);
}
const base='docs/pruebas-transferencia/cargador/'+p.lote+'/',m=read(base+'imagenes.json'),dest='static/images/estudios/'+id+'/',url='/biblia-visual-interactiva/images/estudios/'+id+'/';
if(m.id!==p.lote||!Array.isArray(m.files)||m.files.length!==p.imagenes.length||new Set(p.imagenes.map(x=>x.role)).size!==p.imagenes.length)fail('Manifiesto visual inválido');
const rv=p.rve??[];
if(!Array.isArray(rv)||new Set(rv.map(x=>x.role)).size!==rv.length||rv.some(x=>!/^rve-(0[1-9]|[1-3][0-9]|40)$/.test(x.role)||!p.imagenes.some(i=>i.role===x.role)))fail('Metadatos RVE inválidos');
const files=[];
for(const i of p.imagenes){
 const role=i.role;
 if(!['banner',...kinds].includes(role)&&!/^rve-(0[1-9]|[1-3][0-9]|40)$/.test(role))fail('Rol inválido: '+role);
 const src=base+role+'.webp',target=dest+role+'.webp',a=fs.readFileSync(src),f=m.files.find(x=>x.path===src);
 if(!f||f.bytes!==a.length||i.bytes!==a.length||f.sha256!==hash(a)||i.sha256!==hash(a))fail('Integridad visual: '+role);
 execFileSync('webpinfo',['-quiet',src]);
 if(fs.existsSync(target))fail('Imagen existente: '+role);
 if(role==='banner'){if(d.bannerImage)fail('Banner existente');d.bannerImage='images/estudios/'+id+'/banner.webp';if(p.bannerConTitulo===true)d.bannerConTitulo=true}
 else if(kinds.includes(role)){const card=tarjetasDelRol(d,role)[0];if(!card||card.image)fail('Miniatura existente o tarjeta ausente: '+role);card.image=url+role+'.webp'}
 else{const v=rv.find(x=>x.role===role);if(!v||![v.title,v.description,v.reference].every(x=>typeof x==='string'&&x.trim())||(d.central??[]).some(x=>x.id===id+'-'+role))fail('RVE inválido o existente: '+role);(d.central??=[]).push({id:id+'-'+role,title:v.title,type:'rve',image:url+role+'.webp',visual:{src:url+role+'.webp',alt:v.title+'. '+v.description,description:v.description,reference:v.reference}})}
 files.push({target,a});
}
d.central?.sort((a,b)=>a.type==='exegesis'?-1:b.type==='exegesis'?1:a.id.localeCompare(b.id));
if(args.includes('--aplicar')){
 const original=fs.readFileSync(descriptor),created=[];
 try{fs.mkdirSync(dest,{recursive:true});for(const f of files){fs.writeFileSync(f.target,f.a,{flag:'wx'});created.push(f.target)}fs.writeFileSync(descriptor,JSON.stringify(d,null,2)+'\n');execFileSync(process.execPath,['scripts/editorial.mjs','--check'],{stdio:'inherit'})}
 catch(e){for(const f of created)fs.rmSync(f,{force:true});fs.writeFileSync(descriptor,original);throw e}
}
console.log('Actualización visual validada: '+id+'; '+files.length+' imágenes');
