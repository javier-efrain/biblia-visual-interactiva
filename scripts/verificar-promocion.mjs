import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const [base,head,id,solicitud=id]=process.argv.slice(2);const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id??'')||![base,head].every(x=>/^[a-f0-9]{40}$/.test(x??'')))throw Error('Uso: verificar-promocion BASE_SHA HEAD_SHA ID');
if(git('merge-base',base,head)!==base)throw Error('El candidato debe partir del destino exacto');
const paquete=JSON.parse(git('show',base+':docs/produccion/solicitudes/'+solicitud+'.json'));const soloTexto=paquete.soloTexto===true;
if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(solicitud)||paquete.id!==id)throw Error('Solicitud incompatible');
if(paquete.actualizarTexto===true){
 const {createHash}=await import('node:crypto');
 const hash=s=>createHash('sha256').update(s).digest('hex');
 const dir='contenido-editorial/compartidos/'+id+'/';
 const descriptor=JSON.parse(git('show',base+':src/lib/data/estudios-compartidos/'+id+'.json'));
 const roles={contexto:'contexto',exegesis:'central',ensenanza:'ensenanza',devocional:'devocional'};
 const manifests=git('ls-tree','-r','--name-only',base,dir).split('\n').filter(f=>f.endsWith('/formato23.json'));
 const expected=new Map(),allowed=new Set();
 for(const t of paquete.textos){
  const cards=(descriptor[roles[t.role]]??[]).filter(c=>c.type===t.role);
  if(cards.length!==1)throw Error('Tarjeta ambigua');
  const matches=manifests.flatMap(f=>JSON.parse(git('show',base+':'+f)).recursos.filter(e=>e.id===cards[0].id).map(e=>({f,e})));
  if(matches.length!==1)throw Error('Manifiesto ambiguo');
  const {f,e}=matches[0],target=f.slice(0,-'formato23.json'.length)+e.archivo;
  if(e.sha256!==t.sha256Anterior||hash(t.markdown)!==t.sha256)throw Error('Sello incompatible');
  if(!expected.has(f))expected.set(f,JSON.parse(git('show',base+':'+f)));
  expected.get(f).recursos.find(x=>x.id===e.id).sha256=t.sha256;
  allowed.add(target);allowed.add(f);
  const actual=execFileSync('git',['show',head+':'+target],{encoding:'utf8'});
  if(actual!==t.markdown)throw Error('Original diferente al aprobado');
 }
 for(const [f,m] of expected)if(JSON.stringify(JSON.parse(git('show',head+':'+f)))!==JSON.stringify(m))throw Error('Manifiesto alterado fuera de alcance');
 const index='src/lib/data/editorial-generado/revisiones.json';
 allowed.add(index);
 const before=JSON.parse(git('show',base+':'+index)),after=JSON.parse(git('show',head+':'+index));
 for(const t of paquete.textos){const card=descriptor[roles[t.role]].find(c=>c.type===t.role);before[card.id].markdown=t.markdown;}
 if(JSON.stringify(before)!==JSON.stringify(after))throw Error('Índice alterado fuera de alcance');
 const rows=git('diff','--name-status','--no-renames',base,head).split('\n').filter(Boolean);
 if(!rows.length||rows.some(row=>{const [s,f]=row.split('\t');return s!=='M'||!allowed.has(f)}))throw Error('Actualización fuera de alcance');
 console.log('Actualización textual selectiva validada: '+id);process.exit(0)
}
if(paquete.soloVisual===true){const descriptor='src/lib/data/estudios-compartidos/'+id+'.json';const expected=new Set(paquete.imagenes.map(x=>'A\tstatic/images/estudios/'+id+'/'+x.role+'.webp'));expected.add('M\t'+descriptor);const actual=git('diff','--name-status','--no-renames',base,head).split('\n');if(actual.length!==expected.size||actual.some(x=>!expected.has(x)))throw Error('Cambios visuales fuera de alcance');console.log('Promoción visual selectiva validada: '+id);process.exit(0)}
const rows=git('diff','--name-status','--no-renames',base,head).split('\n').filter(Boolean);const required=new Set(['src/lib/data/estudios-compartidos/'+id+'.json',...['contexto','exegesis','ensenanza','devocional','formato23'].map(x=>'contenido-editorial/compartidos/'+id+'/'+x+(x==='formato23'?'.json':'.md')),...(soloTexto?[]:['banner','contexto','exegesis','ensenanza','devocional']).map(x=>'static/images/estudios/'+id+'/'+x+'.webp')]);let divisions=0,rves=0;
for(const row of rows){const [status,f]=row.split('\t');if(!['A','M'].includes(status))throw Error('Cambio prohibido: '+row);const own=required.has(f)||new RegExp('^static/images/estudios/'+id+'/rve-[0-9]{2}\\.webp$').test(f);if(own){if(soloTexto&&f.startsWith('static/'))throw Error('Imagen inesperada: '+f);if(status!=='A')throw Error('No sobrescribir: '+f);required.delete(f);if(f.includes('/rve-'))rves++;continue}if(/^src\/lib\/data\/divisiones\/(mateo|marcos|lucas|juan)-[0-9]+\.json$/.test(f)){const after=JSON.parse(git('show',head+':'+f)),before=status==='M'?JSON.parse(git('show',base+':'+f)):{...after,sections:[]};const retained=after.sections.filter(x=>x.estudioId!==id);if(JSON.stringify({...after,sections:retained})!==JSON.stringify(before)||!after.sections.some(x=>x.estudioId===id))throw Error('Divisiones ajenas alteradas: '+f);divisions++;continue}if(/^src\/lib\/data\/editorial-generado\/(originales|revisiones)\.json$/.test(f))continue;throw Error('Archivo fuera del estudio: '+f)}
if(required.size||!divisions||(!soloTexto&&!rves))throw Error('Candidato incompleto: '+[...required].join(', '));console.log('Promoción selectiva validada: '+id+'; '+rows.length+' archivos');
