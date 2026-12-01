import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('./integrar-estudio.mjs',import.meta.url));
test('simulación, integración y protección',()=>{
const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'bvi-'));
const write=(f,s)=>{const p=path.join(cwd,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const id='ensayo',dir='contenido-editorial/compartidos/'+id,kinds=['contexto','exegesis','ensenanza','devocional'];
try{
for(const k of kinds)write(dir+'/'+k+'.md','# Título\n\n## 1. Apartado\n\nTexto aprobado.\n');
for(const k of ['banner',...kinds,'rve-01'])write('static/images/estudios/'+id+'/'+k+'.png',fs.readFileSync(new URL('../tests/fixtures/upload-probe.png',import.meta.url)));
write('scripts/editorial.mjs','');
write('paquete.json',JSON.stringify({id,title:'Ensayo',aprobado:true,titulos:Object.fromEntries(kinds.map(k=>[k,k])),pasajes:[{book:'MRK',chapter:4,startVerse:1,endVerse:9},{book:'MAT',chapter:13,startVerse:1,endVerse:9}],rve:[{title:'RVE',description:'Descripción',reference:'Marcos 4'}]}));
const run=(...args)=>execFileSync(process.execPath,[script,'paquete.json',...args],{cwd,stdio:'pipe'});
run();assert.equal(fs.existsSync(path.join(cwd,dir,'formato23.json')),false);
run('--aplicar');assert.equal(JSON.parse(fs.readFileSync(path.join(cwd,dir,'formato23.json'))).recursos.length,4);
for(const f of ['marcos-4','mateo-13'])assert.equal(JSON.parse(fs.readFileSync(path.join(cwd,'src/lib/data/divisiones',f+'.json'))).sections[0].estudioId,id);
run('--aplicar');write(dir+'/contexto.md','Alterado');assert.throws(()=>run('--aplicar'));
}finally{fs.rmSync(cwd,{recursive:true,force:true})}
});
