import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {rolesDelPaquete,rolesDeImagen} from './roles-editoriales.mjs';

const [ruta,base,...extras]=process.argv.slice(2);
const fail=m=>{throw Error(m)};
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'});
const slug=x=>typeof x==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
const hash=x=>createHash('sha256').update(x).digest('hex');
if(!ruta||extras.length||!/^[a-f0-9]{40}$/.test(base??''))fail('Uso: preparar-publicacion PAQUETE.json BASE_SHA');
if(git('rev-parse','HEAD').trim()!==base)fail('El candidato no parte de la base oficial indicada');
const p=JSON.parse(fs.readFileSync(ruta,'utf8'));
if(p.versionPaquete!==1||p.aprobado!==true||!slug(p.id)||p.actualizarTexto===true||(p.soloVisual===true&&p.soloTexto===true))fail('Paquete de publicación inválido');
const {id}=p,visual=p.soloVisual===true,textual=p.soloTexto===true;
if(!Array.isArray(p.imagenes)||!Array.isArray(p.rve))fail('Manifiesto visual inválido');
const roles=visual?[]:rolesDelPaquete(p);
const imgs=p.imagenes.map(x=>x?.role);
if(new Set(imgs).size!==imgs.length||imgs.some(x=>!['banner','contexto','exegesis','ensenanza','devocional'].includes(x)&&!(typeof x==='string'&&/^rve-(0[1-9]|[1-3][0-9]|40)$/.test(x))))fail('Roles visuales inválidos');
if(textual&&(imgs.length||p.rve.length))fail('Una publicación textual no declara imágenes ni RVE');
if(!textual&&!slug(p.lote))fail('Lote inválido');
if(!visual&&!textual&&JSON.stringify([...imgs].sort())!==JSON.stringify(rolesDeImagen(roles,p.rve).sort()))fail('Imágenes distintas del alcance');
const lote=textual?null:'docs/pruebas-transferencia/cargador/'+p.lote+'/';
const transitorios=new Set(lote?[lote+'imagenes.json',...imgs.map(x=>lote+x+'.webp')]:[]);
const estado=()=>git('status','--porcelain=v1','--untracked-files=all','-z').split('\0').filter(Boolean);
const temporal=x=>x.startsWith('?? ')&&transitorios.has(x.slice(3));
if(estado().some(x=>!temporal(x)))fail('El candidato debe empezar limpio, salvo el lote temporal');
const dir='contenido-editorial/compartidos/'+id+'/';
const descriptor='src/lib/data/estudios-compartidos/'+id+'.json';
const index='src/lib/data/editorial-generado/revisiones.json';
const allowed=new Set([descriptor,...imgs.map(x=>'static/images/estudios/'+id+'/'+x+'.webp')]);
const required=new Set(allowed);
admitirTextos();
function admitirTextos(){
 if(visual)return;
 const libros={MAT:'mateo',MRK:'marcos',LUK:'lucas',JHN:'juan'};
 for(const f of [dir+'formato23.json',...roles.map(x=>dir+x+'.md'),index]){
   allowed.add(f);required.add(f);
 }
 for(const v of p.pasajes??[]){
   if(!Object.hasOwn(libros,v.book)||!Number.isInteger(v.chapter)||v.chapter<1)fail('Pasaje de publicación inválido');
   const f='src/lib/data/divisiones/'+libros[v.book]+'-'+v.chapter+'.json';
   allowed.add(f);required.add(f);
 }
}
execFileSync(process.execPath,['scripts/recibir-paquete.mjs',ruta,'--aplicar'],{stdio:'inherit'});
const changes=estado().filter(x=>!temporal(x));
for(const row of changes){
 const status=row.slice(0,2),f=row.slice(3);
 if(!allowed.has(f))fail('Cambio fuera de alcance: '+f);
 if(f===descriptor&&visual ? status!==' M' :
    f===index||f.startsWith('src/lib/data/divisiones/') ? ![' M','??'].includes(status) : status!=='??')fail('Cambio no permitido: '+row);
 required.delete(f);
}
if(required.size)fail('Candidato incompleto: '+[...required].join(', '));
if(!visual){
 const manifest=JSON.parse(fs.readFileSync(dir+'formato23.json','utf8'));
 if(manifest.recursos.length!==roles.length)fail('Alcance editorial diferente');
 for(const t of p.textos){
   const r=manifest.recursos.find(e=>e.archivo===t.role+'.md'&&e.id===id+'-'+t.role);
   if(r?.sha256!==t.sha256||hash(fs.readFileSync(dir+r.archivo))!==t.sha256)fail('Sello editorial no coincide: '+t.role);
 }
 const previo=JSON.parse(git('show',base+':'+index)),actual=JSON.parse(fs.readFileSync(index,'utf8'));
 const existentes=new Set(Object.keys(previo));
 if(Object.entries(previo).some(([k,v])=>JSON.stringify(actual[k])!==JSON.stringify(v))||
    JSON.stringify(Object.keys(actual).filter(k=>!existentes.has(k)).sort())!==JSON.stringify(roles.map(k=>id+'-'+k).sort()))fail('Índice ajeno modificado');
 for(const f of [...allowed].filter(x=>x.startsWith('src/lib/data/divisiones/'))){
   const d=JSON.parse(fs.readFileSync(f,'utf8')), retention={...d,sections:d.sections.filter(s=>s.estudioId!==id)};
   const previo=git('ls-tree',base,'--',f).trim()?JSON.parse(git('show',base+':'+f)):{...d,sections:[]};
   if(JSON.stringify(retention)!==JSON.stringify(previo))fail('Divisiones ajenas modificadas: '+f);
 }
}
for(const i of p.imagenes){
 const blob=fs.readFileSync('static/images/estudios/'+id+'/'+i.role+'.webp');
 if(blob.length!==i.bytes||hash(blob)!==i.sha256)fail('Sello visual no coincide: '+i.role);
}
execFileSync(process.execPath,['scripts/editorial.mjs','--check'],{stdio:'inherit'});
console.log('Candidato oficial verificado, sin publicar: '+id+'; '+(visual?'visual':textual?'textual':'integral')+'; '+changes.length+' archivos.');
