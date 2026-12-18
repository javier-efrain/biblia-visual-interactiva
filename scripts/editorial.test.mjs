import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {renderMarkdown} from '../src/lib/editorial/markdown.mjs';
test('original exacto y componentes',()=>{const original=readFileSync('contenido-editorial/demostracion/demo.md','utf8');const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/originales.json','utf8'));assert.equal(data.demo.markdown,original);const html=renderMarkdown(original);for(const s of ['<table>','<blockquote>','<strong>','<em>','εὐαγγέλιον','שָׁלוֹם','<ol>','<ul>','editorial-palabra','editorial-verdad-central','editorial-nota','editorial-reflexion'])assert.ok(html.includes(s),s);});
test('HTML no ejecutable y etiquetas inválidas',()=>{assert.ok(!renderMarkdown('<script>alert(1)</script>').includes('<script>'));assert.ok(!renderMarkdown('[x](javascript:alert(1))').includes('href='));assert.throws(()=>renderMarkdown(':::nota\ntexto'));assert.throws(()=>renderMarkdown(':::inventado\ntexto\n:::'));});

test('enlaces conservan URL y escapan atributos',()=>{const html=renderMarkdown('[**Fuente**](https://example.org/a*b*c?q=1&x=2)');assert.ok(html.includes('href="https://example.org/a*b*c?q=1&amp;x=2"'));assert.ok(html.includes('<strong>Fuente</strong>'));assert.ok(renderMarkdown('[x](https://example.org/"onclick="alert)').includes('&quot;onclick=&quot;'));});

import {renderEditorial,seccionesEditorial} from '../src/lib/editorial/formato.mjs';
test('formato 2.3 genérico y compatibilidad',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/revisiones.json','utf8'));for(const e of Object.values(data))assert.ok(renderEditorial(e.markdown,undefined,e.tablas).includes('<h3>'));for(const [id,e] of Object.entries(data)){if(!e.navegacion)continue;const sections=seccionesEditorial(e.markdown);assert.ok(sections.length,id);assert.equal(new Set(sections.map(s=>s.id)).size,sections.length,id);for(const sec of sections)assert.ok(renderEditorial(e.markdown,sec.id,e.tablas).trim(),id+' '+sec.id);}assert.throws(()=>renderEditorial('Texto ⁹'));const otro='# Otro libro\n\n## 1. Primera sección\n\nTexto.\n\n## 2. Fuentes\n\n1. Fuente';assert.equal(seccionesEditorial(otro).length,2);assert.ok(renderEditorial(otro,'seccion-2').includes('Fuente'));});

test('fuentes y apartados de otros libros sin posiciones fijas',()=>{const md='# Otro\n\n## 3. Pacto\n\nTexto ¹.\n\n## 7. Fuentes\n\n1. Fuente real';assert.ok(renderEditorial(md,'seccion-3').includes('popovertarget="bvi-fuente-1"'));assert.ok(renderEditorial(md,'seccion-7').includes('Fuente real'));assert.throws(()=>renderEditorial(md.replace('1. Fuente real','1. Fuente real\n1. Duplicada')));});

import {createHash} from 'node:crypto';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
function manifests(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?manifests(join(dir,e.name)):e.name==='formato23.json'?[join(dir,e.name)]:[]);}
test('sellos SHA-256 y correspondencia exacta de revisiones',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/revisiones.json','utf8'));let count=0;for(const file of manifests('contenido-editorial'))for(const e of JSON.parse(readFileSync(file,'utf8')).recursos){const md=readFileSync(join(file.slice(0,-'formato23.json'.length),e.archivo),'utf8');assert.equal(e.estado,'aprobado');assert.equal(createHash('sha256').update(md).digest('hex'),e.sha256);assert.notEqual(createHash('sha256').update(md+' ').digest('hex'),e.sha256);assert.equal(data[e.id].markdown,md);count++;}assert.equal(count,Object.keys(data).length);});
test('todos los originales históricos siguen siendo renderizables',()=>{const data=JSON.parse(readFileSync('src/lib/data/editorial-generado/originales.json','utf8'));for(const [id,e] of Object.entries(data))assert.ok(renderMarkdown(e.markdown).length,id);});

test('cita bíblica con línea vacía y referencia en un único bloque',()=>{const html=renderMarkdown('> Hace parar la tempestad.\n>\n> — Salmo 107:29');assert.equal((html.match(/<blockquote>/g)||[]).length,1);assert.ok(html.includes('<p>— Salmo 107:29</p>'));assert.ok(!html.includes('&gt;'));});
test('metadatos internos no visibles',()=>{const html=renderMarkdown('BVI · Experimental 3.0 · Versión 2\n\nTexto aprobado.\n\n<!-- Cotejo pendiente -->\n### Referencias académicas para el cotejo');assert.ok(html.includes('Texto aprobado.'));assert.ok(html.includes('Referencias académicas'));assert.ok(!/Experimental|pendiente|para el cotejo/.test(html));});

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
