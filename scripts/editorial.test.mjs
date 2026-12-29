import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {renderMarkdown} from '../src/lib/editorial/markdown.mjs';
test('original exacto y componentes',()=>{const original=readFileSync('contenido-editorial/demostracion/demo.md','utf8');const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/originales.json','utf8'));assert.equal(data.demo.markdown,original);const html=renderMarkdown(original);for(const s of ['<table>','<blockquote>','<strong>','<em>','εὐαγγέλιον','שָׁלוֹם','<ol>','<ul>','editorial-palabra','editorial-verdad-central','editorial-nota','editorial-reflexion'])assert.ok(html.includes(s),s);});
test('HTML no ejecutable y etiquetas inválidas',()=>{assert.ok(!renderMarkdown('<script>alert(1)</script>').includes('<script>'));assert.ok(!renderMarkdown('[x](javascript:alert(1))').includes('href='));assert.throws(()=>renderMarkdown(':::nota\ntexto'));assert.throws(()=>renderMarkdown(':::inventado\ntexto\n:::'));});

test('enlaces conservan URL y escapan atributos',()=>{const html=renderMarkdown('[**Fuente**](https://example.org/a*b*c?q=1&x=2)');assert.ok(html.includes('href="https://example.org/a*b*c?q=1&amp;x=2"'));assert.ok(html.includes('<strong>Fuente</strong>'));assert.ok(renderMarkdown('[x](https://example.org/"onclick="alert)').includes('&quot;onclick=&quot;'));});

import {renderEditorial,seccionesEditorial} from '../src/lib/editorial/formato.mjs';
test('formato 2.3 genérico y compatibilidad',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/revisiones.json','utf8'));for(const e of Object.values(data))assert.ok(/<h[3-6]>/.test(renderEditorial(e.markdown,undefined,e.tablas)));for(const [id,e] of Object.entries(data)){if(!e.navegacion)continue;const sections=seccionesEditorial(e.markdown);assert.ok(sections.length,id);assert.equal(new Set(sections.map(s=>s.id)).size,sections.length,id);for(const s of sections)assert.ok(renderEditorial(e.markdown,s.id,e.tablas).trim(),id+' '+s.id);}assert.throws(()=>renderEditorial('Texto ⁹'));const otro='# Otro libro\n\n## 1. Primera sección\n\nTexto.\n\n## 2. Fuentes\n\n1. Fuente';assert.equal(seccionesEditorial(otro).length,2);assert.ok(renderEditorial(otro,'seccion-2').includes('Fuente'));});

test('fuentes y apartados de otros libros sin posiciones fijas',()=>{const md='# Otro\n\n## 3. Pacto\n\nTexto ¹.\n\n## 7. Fuentes\n\n1. Fuente real';assert.ok(renderEditorial(md,'seccion-3').includes('popovertarget="bvi-fuente-1"'));assert.ok(renderEditorial(md,'seccion-7').includes('Fuente real'));assert.throws(()=>renderEditorial(md.replace('1. Fuente real','1. Fuente real\n1. Duplicada')));});

import {createHash} from 'node:crypto';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
function manifests(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?manifests(join(dir,e.name)):e.name==='formato23.json'?[join(dir,e.name)]:[]);}
test('sellos SHA-256 y correspondencia exacta de revisiones',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/revisiones.json','utf8'));let count=0;for(const file of manifests('contenido-editorial'))for(const e of JSON.parse(readFileSync(file,'utf8')).recursos){const md=readFileSync(join(file.slice(0,-'formato23.json'.length),e.archivo),'utf8');assert.equal(e.estado,'aprobado');assert.equal(createHash('sha256').update(md).digest('hex'),e.sha256);assert.notEqual(createHash('sha256').update(md+' ').digest('hex'),e.sha256);assert.equal(data[e.id].markdown,md);count++;}assert.equal(count,Object.keys(data).length);});
test('todos los originales históricos siguen siendo renderizables',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/originales.json','utf8'));for(const [id,e] of Object.entries(data))assert.ok(renderMarkdown(e.markdown).length,id);});

test('cita bíblica con línea vacía y referencia en un único bloque',()=>{const html=renderMarkdown('> Hace parar la tempestad.\n>\n> — Salmo 107:29');assert.equal((html.match(/<blockquote>/g)||[]).length,1);assert.ok(html.includes('<p>— Salmo 107:29</p>'));assert.ok(!html.includes('&gt;'));});
test('metadatos internos no visibles',()=>{const html=renderMarkdown('BVI · Experimental 3.0 · Versión 2\n\nTexto aprobado.\n\n<!-- Cotejo pendiente -->\n### Referencias académicas para el cotejo');assert.ok(html.includes('Texto aprobado.'));assert.ok(html.includes('Referencias académicas'));assert.ok(!/Experimental|pendiente|para el cotejo/.test(html));});

import fs from 'node:fs';
import os from 'node:os';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
test('paquete textual: preparación, recepción, sellos y protección de originales',()=>{
 const root=fs.mkdtempSync(join(os.tmpdir(),'bvi-texto-'));
 const run=(script,...args)=>execFileSync(process.execPath,[resolve('scripts',script),...args],{cwd:root,stdio:'pipe'});
 try{
  const roles=['contexto','exegesis','ensenanza','devocional'];
  const hash=x=>createHash('sha256').update(x).digest('hex');
  fs.mkdirSync(join(root,'originales'));
  fs.cpSync(resolve('scripts'),join(root,'scripts'),{recursive:true});
  fs.cpSync(resolve('src/lib/editorial'),join(root,'src/lib/editorial'),{recursive:true});
  const md='# Prueba\n\n## 1. Texto\n\nContenido aprobado.\n';
  for(const role of roles)fs.writeFileSync(join(root,'originales',role+'.md'),md);
  const p={id:'prueba-textual',title:'Prueba',aprobado:true,soloTexto:true,rve:[],pasajes:[{book:'JHN',chapter:1,startVerse:1,endVerse:5}],titulos:Object.fromEntries(roles.map(x=>[x,x])),textos:roles.map(role=>({role,sha256:hash(md)}))};
  fs.writeFileSync(join(root,'meta.json'),JSON.stringify(p));
  run('preparar-paquete.mjs','meta.json','originales','salida');
  const paquete=JSON.parse(fs.readFileSync(join(root,'salida/paquete.json'),'utf8'));
  assert.deepEqual(paquete.imagenes,[]);
  assert.ok(!fs.existsSync(join(root,'salida/imagenes.zip')));
  run('recibir-paquete.mjs','salida/paquete.json');
  assert.ok(!fs.existsSync(join(root,'contenido-editorial/compartidos/prueba-textual')));
  run('recibir-paquete.mjs','salida/paquete.json','--aplicar');
  const descriptor=JSON.parse(fs.readFileSync(join(root,'src/lib/data/estudios-compartidos/prueba-textual.json'),'utf8'));
  assert.equal(descriptor.bannerImage,undefined);
  assert.equal(descriptor.central.length,1);
  assert.equal(descriptor.central[0].image,undefined);
  assert.ok(!fs.existsSync(join(root,'static/images/estudios/prueba-textual')));
  const manifest=JSON.parse(fs.readFileSync(join(root,'contenido-editorial/compartidos/prueba-textual/formato23.json'),'utf8'));
  assert.equal(manifest.recursos.length,4);
  for(const e of manifest.recursos)assert.equal(e.sha256,hash(md));
  assert.throws(()=>run('recibir-paquete.mjs','salida/paquete.json','--aplicar'));
  const descriptorPath=join(root,'src/lib/data/estudios-compartidos/prueba-textual.json');
  const editorialDir=join(root,'contenido-editorial/compartidos/prueba-textual');
  const seals=Object.fromEntries(fs.readdirSync(editorialDir).map(f=>[f,hash(fs.readFileSync(join(editorialDir,f)))]));
  // PNG de prueba generado por el propio codificador a partir de un PPM.
  fs.writeFileSync(join(root,'pixel.ppm'),Buffer.concat([Buffer.from('P6\n2 2\n255\n'),Buffer.from([255,0,0,255,0,0,255,0,0,255,0,0])]));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  git('init');git('config','user.name','BVI test');git('config','user.email','test@example.invalid');
  git('add','contenido-editorial','src/lib/data');git('commit','-m','Estudio textual integrado');
  const deliver=(role,seq)=>{
   const lote='visual-'+seq,base='docs/pruebas-transferencia/cargador/'+lote+'/';
   fs.mkdirSync(join(root,base),{recursive:true});
   const target=join(root,base,role+'.webp');
   execFileSync('cwebp',['-quiet','-q','95',join(root,'pixel.ppm'),'-o',target]);
   const a=fs.readFileSync(target),entry={role,bytes:a.length,sha256:hash(a)};
   fs.writeFileSync(join(root,base,'imagenes.json'),JSON.stringify({id:lote,files:[{...entry,path:base+role+'.webp'}]}));
   const visual={id:'prueba-textual',lote,soloVisual:true,aprobado:true,versionPaquete:1,formatoImagen:'webp95',imagenes:[entry],rve:role.startsWith('rve-')?[{role,title:'Mapa',description:'Descripción',reference:'Juan 1'}]:[]};
   const file=lote+'.json';fs.writeFileSync(join(root,file),JSON.stringify(visual));
   const solicitud='prueba-textual-visual-'+seq,request='docs/produccion/solicitudes/'+solicitud+'.json';
   fs.mkdirSync(join(root,'docs/produccion/solicitudes'),{recursive:true});
   fs.copyFileSync(join(root,file),join(root,request));
   git('add',request);git('commit','-m','Solicitud visual');
   const before=git('rev-parse','HEAD');
   run('recibir-paquete.mjs',file);
   run('recibir-paquete.mjs',file,'--aplicar');
   git('add','static/images/estudios','src/lib/data/estudios-compartidos');
   git('commit','-m','Promoción visual');
   run('verificar-promocion.mjs',before,git('rev-parse','HEAD'),'prueba-textual',solicitud);
   assert.throws(()=>run('recibir-paquete.mjs',file,'--aplicar'));
   return file;
  };
  deliver('banner',1);deliver('rve-03',2);deliver('contexto',3);
  const visualDescriptor=JSON.parse(fs.readFileSync(descriptorPath,'utf8'));
  assert.ok(visualDescriptor.bannerImage.endsWith('banner.webp'));
  assert.ok(visualDescriptor.contexto[0].image.endsWith('contexto.webp'));
  assert.ok(visualDescriptor.central[1].visual.src.endsWith('rve-03.webp'));
  for(const [f,sha] of Object.entries(seals))assert.equal(hash(fs.readFileSync(join(editorialDir,f))),sha);
  paquete.id='prueba-alterada';
  paquete.textos[0].markdown+='alterado';
  fs.writeFileSync(join(root,'alterado.json'),JSON.stringify(paquete));
  assert.throws(()=>run('recibir-paquete.mjs','alterado.json'));
  delete p.soloTexto;
  fs.writeFileSync(join(root,'meta.json'),JSON.stringify(p));
  assert.throws(()=>run('preparar-paquete.mjs','meta.json','originales','otro'));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

 test('actualización parcial: simulación, sellos y conservación del descriptor',()=>{const root=fs.mkdtempSync(join(os.tmpdir(),'bvi-update-'));try{const dir=join(root,'contenido-editorial/compartidos/demo/piloto');fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(join(root,'src/lib/data/estudios-compartidos'),{recursive:true});fs.cpSync(resolve('scripts'),join(root,'scripts'),{recursive:true});fs.cpSync(resolve('src/lib/editorial'),join(root,'src/lib/editorial'),{recursive:true});const old='# Demo\n\n## Uno\n\nAnterior.\n',next='# Demo\n\n## Uno\n\nNuevo.\n\n## Dos\n\nOtro.\n',hash=x=>createHash('sha256').update(x).digest('hex');const descriptor=join(root,'src/lib/data/estudios-compartidos/demo.json'),original=join(dir,'contexto.md');const d=JSON.stringify({id:'demo',contexto:[{id:'ctx-demo',type:'contexto',image:'original.webp'}],central:[{id:'rve',type:'rve'}]});fs.writeFileSync(descriptor,d);fs.writeFileSync(original,old);fs.writeFileSync(join(dir,'formato23.json'),JSON.stringify({version:'2.3',recursos:[{id:'ctx-demo',archivo:'contexto.md',estado:'aprobado',navegacion:true,tablas:'tabla',sha256:hash(old)}]}));const p={id:'demo',versionPaquete:1,aprobado:true,actualizarTexto:true,textos:[{role:'contexto',markdown:next,sha256:hash(next),sha256Anterior:hash(old)}]};fs.writeFileSync(join(root,'p.json'),JSON.stringify(p));const run=(...args)=>execFileSync(process.execPath,['scripts/actualizar-textos.mjs','p.json',...args],{cwd:root,stdio:'pipe'});run();assert.equal(fs.readFileSync(original,'utf8'),old);run('--aplicar');assert.equal(fs.readFileSync(original,'utf8'),next);assert.equal(fs.readFileSync(descriptor,'utf8'),d);assert.equal(readFileSync(join(root,'src/lib/data/editorial-generado/revisiones.json'),'utf8').includes('Nuevo.'),true);assert.throws(()=>run('--aplicar'));}finally{fs.rmSync(root,{recursive:true,force:true})}});

test('Markdown de Google Docs: listas con asterisco, énfasis y escapes',()=>{
 const md='# **4\\. Aplicación**\n\nTexto *en cursiva* y **en negrita**.\n* **Primer punto:** contenido\n* Segundo con _cursiva_ y __negrita__\n+ Tercero\n\n3. Número tres\n4. Número cuatro\n\n***\n\n\\*literal\\* y archivo\\_original.md';
 const html=renderMarkdown(md);
 assert.ok(html.includes('<h3><strong>4. Aplicación</strong></h3>'));
 assert.ok(html.includes('<em>en cursiva</em>')&&html.includes('<strong>en negrita</strong>'));
 assert.ok(html.includes('<ul><li><strong>Primer punto:</strong> contenido</li><li>Segundo con <em>cursiva</em> y <strong>negrita</strong></li><li>Tercero</li></ul>'));
 assert.ok(html.includes('<ol start="3"><li>Número tres</li><li>Número cuatro</li></ol>'));
 assert.ok(html.includes('<hr>'));
 assert.ok(html.includes('&#42;literal&#42;')&&html.includes('archivo&#95;original.md'));
 assert.ok(renderMarkdown('**texto *interno* final**').includes('<strong>texto <em>interno</em> final</strong>'));
 assert.ok(renderMarkdown('***ambos***').includes('<strong><em>ambos</em></strong>'));
});

test('Para recordar: un recuadro sin cambiar el texto ni convertir otras listas',()=>{
 const html=renderMarkdown('* **Para recordar:** Texto *central*.\n\n* **Aplicación:** Acción.\n* Otra.\n\n**Para recordar:** Segunda idea.');
 assert.equal((html.match(/class="editorial-recordar"/g)||[]).length,2);
 assert.ok(html.includes('<strong>Para recordar:</strong> Texto <em>central</em>.'));
 assert.ok(html.includes('<ul><li><strong>Aplicación:</strong> Acción.</li><li>Otra.</li></ul>'));
});

test('bloques importados: jerarquía de subtítulos y navegación coherente',()=>{
 const md='# **Contexto (v1.0)**\n\n# **Bloque 1: Introducción**\n\n# **Subtítulo**\n\nTexto en el primer bloque.\n\n# **Bloque 2: Segundo**\n\n## Otro subtítulo\n\nTexto en el segundo bloque.';
 const sections=seccionesEditorial(md);
 assert.deepEqual(sections.map(s=>s.label),['Bloque 1: Introducción','Bloque 2: Segundo']);
 assert.ok(renderEditorial(md,sections[0].id).includes('<h4><strong>Subtítulo</strong></h4>'));
 assert.ok(renderEditorial(md,sections[1].id).includes('<h4>Otro subtítulo</h4>'));
 assert.ok(!renderEditorial(md,sections[0].id).includes('Texto en el segundo bloque.'));
});

test('estudios recientes aprobados: se leen sus listas y recordatorios reales',()=>{
 const base='contenido-editorial/compartidos/';
 const juan=readFileSync(base+'prologo-teologico-juan/ensenanza.md','utf8');
 const lucas=readFileSync(base+'prefacio-historico-lucas/ensenanza.md','utf8');
 assert.equal((renderEditorial(juan).match(/<li>/g)||[]).length,8);
 assert.equal((renderEditorial(lucas).match(/<li>/g)||[]).length,6);
 const exegesis=readFileSync(base+'prologo-teologico-juan/exegesis.md','utf8');
 const apartados=seccionesEditorial(exegesis);
 assert.equal(apartados.length,3);
 for(const a of apartados) assert.ok(renderEditorial(exegesis,a.id).includes('class="editorial-recordar"'));
});

test('metadatos de cabecera: no mostrar pasaje base ni aprobación en contexto y exégesis',()=>{
 const base='contenido-editorial/compartidos/anuncio-nacimiento-juan-bautista/';
 for(const role of ['contexto','exegesis']){
  const md=readFileSync(base+role+'.md','utf8');
  const sections=seccionesEditorial(md);
  assert.equal(sections.length,role==='contexto'?4:5);
  for(const selected of [undefined,...sections.map(s=>s.id)]){
   const html=renderEditorial(md,selected);
   assert.ok(!/Pasaje base:|Estado de aprobación:/.test(html));
  }
  assert.ok(md.includes('Pasaje base:')&&md.includes('Estado de aprobación:'));
 }
 const md='# Contexto\n\n- **Pasaje base:** Lucas 1\n- **Estado de aprobación:** aprobado\n- **Insumo previo:** investigación\n\n## Bloque 1: Inicio\n\n**Estado de aprobación:** frase del contenido.';
 const html=renderEditorial(md);
 assert.ok(html.includes('Insumo previo')&&html.includes('frase del contenido'));
 assert.ok(!html.includes('Lucas 1'));
 const teaching=renderEditorial(md.replace('# Contexto','# Enseñanza'));
 assert.ok(teaching.includes('Lucas 1'));
});


test('apartados temáticos H1 sin numerar y encabezados H2 exportados por Docs',()=>{
 const md='# **Primer marco histórico**\n\nPrimer contenido.\n\n# **Segundo marco social**\n\nSegundo contenido.\n\n# **Tercer marco literario**\n\nTercer contenido.';
 const sections=seccionesEditorial(md);
 assert.deepEqual(sections.map(s=>s.label),['Primer marco histórico','Segundo marco social','Tercer marco literario']);
 for(const [i,s] of sections.entries()) assert.ok(renderEditorial(md,s.id).includes(['Primer','Segundo','Tercer'][i]+' contenido.'));
 assert.ok(!renderEditorial(md,sections[0].id).includes('Segundo contenido.'));
 assert.equal(seccionesEditorial('# **1\\. Punto de tensión**\n\nTexto.\n\n# **2\\. Verdad central**\n\nTexto.').length,0);
 assert.ok(/<h[3-6]>/.test(renderEditorial('## Bloque temático\n\nContenido.')));
});


test('cabecera versionada y autocontrol terminal ocultos sin modificar el original',()=>{
 const md='# **Contexto (v1.0) — Prueba**\n\n* Estudio en cronología BVI: 09\n* **Insumo previo:** investigación\n* Archivo: fuente.md\n\n# **Bloque 1: Lectura**\n\nContenido real.\n\n# **Bloque 2: Historia**\n\nOtro contenido.\n\n# **Autocontrol del manual (Contexto v1.0)**\n\n* Guardado en Drive.';
 const sections=seccionesEditorial(md);
 assert.equal(sections.length,2);
 for(const selected of [undefined,...sections.map(s=>s.id)]){
  const html=renderEditorial(md,selected);
  assert.ok(!/Estudio en cronología BVI|Insumo previo|fuente\.md|Autocontrol del manual|Guardado en Drive/.test(html));
 }
 assert.ok(renderEditorial(md).includes('Contenido real.'));
 assert.ok(md.includes('Autocontrol del manual'));
});


test('bloques explícitos exportados como H3 y metadatos H2',()=>{
 const md='## **Contexto (v1.0) — Prueba**\n\n* **Estudio en cronología BVI:** N° 17\n* **Pasaje base:** Mateo 2:13–15\n\n### **Propuesta de bloques temáticos (botones BVI)**\n\n1. Primera propuesta\n\n### **Bloque 1: Primer tema**\n\nContenido primero.\n\n### **Bloque 2: Segundo tema**\n\nContenido segundo.';
 const sections=seccionesEditorial(md);
 assert.deepEqual(sections.map(x=>x.label),['Bloque 1: Primer tema','Bloque 2: Segundo tema']);
 const first=renderEditorial(md,sections[0].id), second=renderEditorial(md,sections[1].id);
 assert.ok(first.includes('Contenido primero.')&&!first.includes('Contenido segundo.'));
 assert.ok(second.includes('Contenido segundo.')&&!second.includes('Contenido primero.'));
 assert.ok(!first.includes('Pasaje base')&&!first.includes('Propuesta de bloques')&&!first.includes('Primera propuesta'));
 const sinCabecera='### **Bloque 1: Uno**\n\nTexto uno.\n\n### **Bloque 2: Dos**\n\nTexto dos.';
 assert.equal(seccionesEditorial(sinCabecera).length,2);
 assert.ok(renderEditorial(sinCabecera,'apartado-2').includes('Texto dos.'));
});

test('predicación de Juan: estudio sinóptico único sin tarjetas históricas duplicadas',()=>{
  const id='predicacion-juan-bautista';
  const descriptor=JSON.parse(readFileSync('src/lib/data/estudios-compartidos/'+id+'.json','utf8'));
  assert.equal(descriptor.id,id);
  for(const [book,chapter,start,end] of [['mateo',3,1,12],['marcos',1,1,8],['lucas',3,1,18]]){
    const data=JSON.parse(readFileSync('src/lib/data/divisiones/'+book+'-'+chapter+'.json','utf8'));
    const sections=data.sections.filter(s=>s.startVerse<=end&&s.endVerse>=start);
    assert.equal(sections.length,1,book);
    assert.equal(sections[0].estudioId,id);
    assert.equal(sections[0].startVerse,start);
    assert.equal(sections[0].endVerse,end);
  }
  for(const f of ['marcos-1.json','devocionales-marcos-1.json']){
    const blocks=JSON.parse(readFileSync('src/lib/data/recursos/'+f,'utf8')).blocks;
    assert.ok(!blocks.some(b=>b.divisionId==='mrk-1-1'));
    // El bautismo se valida como estudio compartido en su propia prueba.
  }
});


test('bautismo de Jesús: nuevo estudio sinóptico único y retirada de tarjetas históricas',()=>{
  const id='bautismo-de-jesus';
  const descriptor=JSON.parse(readFileSync('src/lib/data/estudios-compartidos/'+id+'.json','utf8'));
  assert.equal(descriptor.id,id);
  assert.equal(descriptor.contexto?.[0].type,'contexto');
  assert.equal(descriptor.central?.filter(x=>x.type==='exegesis').length,1);
  assert.equal(descriptor.ensenanza?.[0].type,'ensenanza');
  assert.equal(descriptor.devocional,undefined);
  for(const [book,chapter,start,end,after] of [['mateo',3,13,17,15],['marcos',1,9,11,10],['lucas',3,21,22,21]]){
    const data=JSON.parse(readFileSync('src/lib/data/divisiones/'+book+'-'+chapter+'.json','utf8'));
    const sections=data.sections.filter(s=>s.startVerse<=end&&s.endVerse>=start);
    assert.equal(sections.length,1,book);
    assert.equal(sections[0].estudioId,id);
    assert.deepEqual([sections[0].startVerse,sections[0].endVerse,sections[0].afterVerse],[start,end,after]);
    if(book==='marcos'){assert.equal(sections[0].id,'mrk-1-2');assert.equal(sections[0].bannerImage,undefined);}
  }
  for(const f of ['marcos-1.json','devocionales-marcos-1.json']){
    const blocks=JSON.parse(readFileSync('src/lib/data/recursos/'+f,'utf8')).blocks;
    assert.ok(!blocks.some(b=>b.divisionId==='mrk-1-2'));
  }
  const state=JSON.parse(readFileSync('src/lib/data/editorial-generado/originales.json','utf8'));
  // La versión oficial conserva los originales históricos, sin publicar sus tarjetas duplicadas.
  assert.ok(Object.keys(state).some(id=>/^(ctx|exe|ens|dev)-mrk-1-2(?:-|$)/.test(id)));
  assert.ok(!/"(?:ctx|exe|ens|dev)-mrk-1-2(?:-|\")/.test(JSON.stringify(descriptor)));
  assert.ok(!JSON.stringify(descriptor).includes('marcos-01-02'));
});
