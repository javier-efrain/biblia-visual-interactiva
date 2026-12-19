// Ensayo real sobre refs locales; solo worktrees efímeros, sin push.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {prepararLote} from './preparar-lote.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:64*1024*1024}).trim();
const root=process.cwd(),temp=fs.mkdtempSync(path.join(os.tmpdir(),'bvi-ensayo-real-'));
const text=(role,label)=>{const markdown='# **Bloque 1: Ensayo**\n\n'+label+'\n';return {role,markdown,sha256:hash(markdown)}};
const books={MAT:'mateo',MRK:'marcos',LUK:'lucas',JHN:'juan'};
try{
 for(const branch of ['develop','main']){
  const base=git('rev-parse','origin/'+branch),work=path.join(temp,branch);
  const id='genealogia-jesus-mateo',dir='contenido-editorial/compartidos/'+id;
  const manifest=JSON.parse(git('show',base+':'+dir+'/formato23.json'));
  const old=manifest.recursos.find(x=>x.archivo==='contexto.md');
  if(!old)throw Error('Falta original de prueba');
  const entregas=[{versionPaquete:1,id,aprobado:true,actualizarTexto:true,textos:[{...text('contexto','Ensayo temporal de modificación editorial; nunca publicar.'),sha256Anterior:old.sha256}]}];
  // Selecciona cuatro huecos reales sin solapamiento de capítulo/versículo.
  for(const [book,name] of Object.entries(books)){
   for(let chapter=2;chapter<=5&&entregas.length<5;chapter++){
    const f='src/lib/data/divisiones/'+name+'-'+chapter+'.json';
    const d=git('ls-tree',base,'--',f)?JSON.parse(git('show',base+':'+f)):{sections:[]};
    let verse=1;while(verse<=10&&d.sections.some(s=>s.startVerse<=verse&&s.endVerse>=verse))verse++;
    if(verse>10)continue;
    const slug='ensayo-lote-'+book.toLowerCase()+'-'+chapter,roles=entregas.length%2?['contexto']:['contexto','exegesis','ensenanza'];
    entregas.push({versionPaquete:1,id:slug,title:'Ensayo temporal',aprobado:true,soloTexto:true,formatoImagen:'webp95',pasajes:[{book,chapter,startVerse:verse,endVerse:verse}],titulos:Object.fromEntries(roles.map(r=>[r,r])),textos:roles.map(r=>text(r,'Prueba no publicable')),imagenes:[],rve:[]});
   }
  }
  if(entregas.length!==5)throw Error('No hay cinco estudios de ensayo');
  try{
   const r=prepararLote({lote:{versionLote:1,id:'ensayo-real',destino:branch,aprobado:true,entregas},base,destino:work,repo:root});
   if(r.estudios!==5||git('rev-parse','origin/'+branch)!==base)throw Error('Ensayo alteró referencia');
   console.log('ENSAYO REAL SIN PUSH: '+branch+' '+r.candidate+'; '+r.estudios+' estudios, un commit.');
   // El candidato oficial se compila con los scripts/dependencias propios de main.
   execFileSync('npm',['ci'],{cwd:work,stdio:'inherit'});
   for(const args of [['run','check'],['test'],['run','build']])execFileSync('npm',args,{cwd:work,stdio:'inherit'});
  }finally{
   if(fs.existsSync(work))git('worktree','remove','--force',work);
  }
 }
}finally{fs.rmSync(temp,{recursive:true,force:true})}
