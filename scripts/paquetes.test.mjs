import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {rolesDelPaquete,rolesDeImagen} from './roles-editoriales.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const hash=x=>createHash('sha256').update(x).digest('hex');
const names=['contexto','exegesis','ensenanza','devocional'];
const study='contenido-editorial/compartidos/prueba';
const descriptor='src/lib/data/estudios-compartidos/prueba.json';
const webp=Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA','base64');

function fixture(t,roles) {
  const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'bvi-test-'));
  t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
  fs.cpSync(path.join(root,'scripts'),path.join(cwd,'scripts'),{recursive:true});
  fs.mkdirSync(path.join(cwd,'src/lib'),{recursive:true});
  fs.cpSync(path.join(root,'src/lib/editorial'),path.join(cwd,'src/lib/editorial'),{recursive:true});
  const put=(f,data)=>{const dest=path.join(cwd,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,data);};
  const get=f=>fs.readFileSync(path.join(cwd,f));
  const exists=f=>fs.existsSync(path.join(cwd,f));
  const json=f=>JSON.parse(get(f));
  const run=(script,args,expected)=> {
    const r=spawnSync(process.execPath,[`scripts/${script}.mjs`,...args],{cwd,encoding:'utf8'});
    if(expected){assert.notEqual(r.status,0);assert.match(r.stderr,expected);}
    else assert.equal(r.status,0,r.stderr);
  };
  const textos=roles.map(role=>{
    const markdown='# Título\n\n# **Bloque 1: Apertura**\n\nAprobado: '+role+'\n';
    put('originales/'+role+'.md',markdown);
    return {role,markdown,sha256:hash(markdown)};
  });
  const meta={id:'prueba',title:'Prueba',aprobado:true,soloTexto:true,
    pasajes:[{book:'LUK',chapter:1,startVerse:1,endVerse:4}],rve:[],
    titulos:Object.fromEntries(roles.map(r=>[r,r])),
    textos:textos.map(({role,sha256})=>({role,sha256}))};
  put('meta.json',JSON.stringify(meta));
  run('preparar-paquete',['meta.json','originales','paquete']);
  return {cwd,put,get,exists,json,run,textos};
}

test('los roles admiten cualquier subconjunto no vacío, sin duplicados ni roles desconocidos',()=>{
  assert.deepEqual(rolesDelPaquete({textos:[{role:'ensenanza'},{role:'contexto'}]}),['contexto','ensenanza']);
  assert.deepEqual(rolesDeImagen(['ensenanza'],[{}]),['banner','ensenanza','rve-01']);
  for(const roles of [[],['falso'],['contexto','contexto']])assert.throws(()=>rolesDelPaquete({textos:roles.map(role=>({role}))}));
});

for(const roles of [names.slice(0,3),names,['ensenanza']]){
  test('preparación, simulación y recepción: '+roles.join(', '),t=>{
    const f=fixture(t,roles);
    f.run('recibir-paquete',['paquete/paquete.json']);
    assert.equal(f.exists(study),false);
    assert.equal(f.exists(descriptor),false);
    assert.equal(f.exists('paquete/imagenes.zip'),false);
    const p=f.json('paquete/paquete.json');
    f.put('duplicado.json',JSON.stringify({...p,textos:[...p.textos,p.textos[0]]}));
    f.run('recibir-paquete',['duplicado.json','--aplicar'],/duplicado/);
    f.put('alterado.json',JSON.stringify({...p,textos:p.textos.map((a,i)=>i===0?{...a,markdown:'alterado'}:a)}));
    f.run('recibir-paquete',['alterado.json','--aplicar'],/Integridad texto/);
    f.run('recibir-paquete',['paquete/paquete.json','--aplicar']);
    const d=f.json(descriptor);
    assert.equal(Object.values(d).flat().filter(x=>x?.type).length,roles.length);
    assert.equal(Object.hasOwn(d,'devocional'),roles.includes('devocional'));
    assert.equal(f.exists(study+'/devocional.md'),roles.includes('devocional'));
    assert.deepEqual(f.json(study+'/formato23.json').recursos.map(x=>x.archivo),roles.map(x=>x+'.md'));
    const div=f.json('src/lib/data/divisiones/lucas-1.json').sections[0];
    assert.deepEqual([div.startVerse,div.endVerse],[1,4]);
    for(const x of f.textos)assert.equal(hash(f.get(study+'/'+x.role+'.md')),x.sha256);
    f.run('recibir-paquete',['paquete/paquete.json','--aplicar'],/Destino existente/);
  });
}

test('actualiza una sección presente sin tocar las demás y rechaza una sección ausente',t=>{
  const f=fixture(t,names.slice(0,3));
  f.run('recibir-paquete',['paquete/paquete.json','--aplicar']);
  const markdown=f.textos[0].markdown+'\nPárrafo nuevo.\n';
  const actualizar=(role,sha256Anterior)=>f.put('actualizar.json',JSON.stringify({
    id:'prueba',versionPaquete:1,aprobado:true,actualizarTexto:true,textos:[{role,markdown,sha256:hash(markdown),sha256Anterior}]
  }));
  actualizar('devocional',f.textos[0].sha256);
  f.run('recibir-paquete',['actualizar.json','--aplicar'],/Sección ausente/);
  actualizar('contexto','0'.repeat(64));
  f.run('recibir-paquete',['actualizar.json','--aplicar'],/Sello anterior/);
  actualizar('contexto',f.textos[0].sha256);
  f.run('recibir-paquete',['actualizar.json','--aplicar']);
  assert.equal(f.get(study+'/contexto.md').toString(),markdown);
  assert.equal(hash(f.get(study+'/exegesis.md')),f.textos[1].sha256);
  assert.equal(f.exists(study+'/devocional.md'),false);
});

const webpDisponible=spawnSync('webpinfo',['-version']).status===0;
test('integración visual sin exégesis ni devocional: agrega RVE, rechaza miniatura huérfana y conserva el original',
  {skip:!webpDisponible&&'requiere webpinfo'},t=>{
  const f=fixture(t,['ensenanza']);
  f.run('recibir-paquete',['paquete/paquete.json','--aplicar']);
  const base='docs/pruebas-transferencia/cargador/lote/';
  const preparar=(role)=>{
    const image={role,bytes:webp.length,sha256:hash(webp)};
    const file=base+role+'.webp';
    f.put(file,webp);
    f.put(base+'imagenes.json',JSON.stringify({id:'lote',files:[{...image,path:file}]}));
    f.put('visual.json',JSON.stringify({id:'prueba',versionPaquete:1,soloVisual:true,
      aprobado:true,lote:'lote',formatoImagen:'webp95',imagenes:[image],
      rve:role.startsWith('rve-')?[{role,title:'RVE',description:'Descripción',reference:'LUC 1'}]:[]}));
  };
  preparar('devocional');
  f.run('recibir-paquete',['visual.json','--aplicar'],/Rol inválido/);
  preparar('rve-01');
  f.run('recibir-paquete',['visual.json','--aplicar']);
  assert.deepEqual(f.json(descriptor).central.map(x=>x.type),['rve']);
  preparar('ensenanza');
  f.run('recibir-paquete',['visual.json','--aplicar']);
  assert.match(f.json(descriptor).ensenanza[0].image,/ensenanza\.webp$/);
  assert.equal(hash(f.get(study+'/ensenanza.md')),f.textos[0].sha256);
  assert.equal(f.exists(study+'/devocional.md'),false);
});

test('el candidato oficial textual parte de la base exacta y rechaza cambios ajenos',t=>{
  const f=fixture(t,names.slice(0,3));
  fs.mkdirSync(path.join(f.cwd,'contenido-editorial'),{recursive:true});
  f.run('editorial',[]);
  const git=(...args)=>{
    const r=spawnSync('git',args,{cwd:f.cwd,encoding:'utf8'});
    assert.equal(r.status,0,r.stderr);return r.stdout.trim();
  };
  git('init','-q');git('add','.');
  git('-c','user.name=BVI Test','-c','user.email=bvi-test@example.invalid','commit','-qm','base');
  const base=git('rev-parse','HEAD');
  f.run('preparar-publicacion',['paquete/paquete.json','0'.repeat(40)],/base oficial/);
  f.put('ajeno.txt','Excluir');
  f.run('preparar-publicacion',['paquete/paquete.json',base],/empezar limpio/);
  fs.rmSync(path.join(f.cwd,'ajeno.txt'));
  f.run('preparar-publicacion',['paquete/paquete.json',base]);
  assert.equal(f.exists(study+'/devocional.md'),false);
  assert.equal(f.exists('static/images/estudios/prueba'),false);
  assert.equal(git('rev-parse','HEAD'),base);
});
