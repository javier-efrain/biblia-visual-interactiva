import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {rolesDelPaquete, rolesDeImagen, tarjetasDelRol} from './roles-editoriales.mjs';

const fail = m => { throw Error(m); };
const slug = x => typeof x === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
const sha = x => typeof x === 'string' && /^[a-f0-9]{40}$/.test(x);
const seal = x => typeof x === 'string' && /^[a-f0-9]{64}$/.test(x);
const hash = x => createHash('sha256').update(x).digest('hex');
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const read = f => JSON.parse(fs.readFileSync(f,'utf8'));
const books = {MAT:'mateo',MRK:'marcos',LUK:'lucas',JHN:'juan'};
const index = 'src/lib/data/editorial-generado/revisiones.json';
const roleImage = r => ['banner','contexto','exegesis','ensenanza','devocional'].includes(r) || /^rve-(0[1-9]|[1-3][0-9]|40)$/.test(r);

export function validarLote(lote) {
  if (lote?.versionLote !== 1 || !slug(lote.id) || lote.aprobado !== true ||
      !['develop','main'].includes(lote.destino) || !Array.isArray(lote.entregas) ||
      !lote.entregas.length || lote.entregas.length > 10) fail('Lote inválido');

  // Promoción explícita y acotada de la infraestructura ya aprobada para banners con título.
  if (lote.infraestructuraBanner !== undefined) {
    const i=lote.infraestructuraBanner;
    const permitidos=['scripts/integrar-visuales.mjs','src/lib/data/biblia/registro-capitulos.ts','src/lib/components/biblia/BannerNarrativo.svelte','src/lib/data/biblia/registro-capitulos.spec.ts'];
    if(lote.destino!=='main'||!sha(i?.base)||!sha(i?.fuente)||
       !Array.isArray(i.archivos)||!same(i.archivos.map(a=>a.ruta).sort(),permitidos.sort())||
       i.archivos.some(a=>!sha(a.anterior)||!sha(a.fuente)||a.anterior===a.fuente)||
       lote.entregas.some(e=>e.soloVisual!==true||e.bannerConTitulo!==true))fail('Infraestructura de banner fuera de alcance');
  }
  const ids = new Map(), transfers = new Set();
  for (const p of lote.entregas) {
    if (p?.versionPaquete !== 1 || !slug(p.id) || p.aprobado !== true) fail('Entrega inválida o sin aprobación');
    const flags = ['soloTexto','soloVisual','actualizarTexto'];
    if (flags.some(k => p[k] !== undefined && typeof p[k] !== 'boolean') ||
        flags.filter(k => p[k] === true).length > 1) fail('Modalidades incompatibles');
    const visual = p.soloVisual === true, update = p.actualizarTexto === true;
    if(p.bannerConTitulo!==undefined&&(p.bannerConTitulo!==true||!visual||!Array.isArray(p.imagenes)||!p.imagenes.some(i=>i?.role==='banner')))fail('Título incrustado requiere banner visual');
    const mode = visual ? 'visual' : update ? 'actualizacion' : 'alta';
    const previous = ids.get(p.id);
    if (previous && (previous.length !== 1 || previous[0] === 'visual' || !visual)) fail('Entrega duplicada o desordenada: '+p.id);
    ids.set(p.id,[...(previous ?? []),mode]);
    if (ids.size > 5) fail('Máximo cinco estudios por lote');
    if (!visual) {
      rolesDelPaquete(p);
      for (const t of p.textos) {
        if (typeof t.markdown !== 'string' || !t.markdown.trim() || !seal(t.sha256) || hash(t.markdown) !== t.sha256) fail('Integridad texto: '+p.id+'/'+t.role);
        if (update && (!seal(t.sha256Anterior) || t.sha256Anterior === t.sha256)) fail('Sello anterior inválido o texto sin cambios');
      }
    } else if (p.textos !== undefined) fail('Visual no admite textos');
    if (p.soloTexto===true || update) {
      for (const k of ['imagenes','rve']) if (p[k] !== undefined && (!Array.isArray(p[k]) || p[k].length)) fail('Texto no admite imágenes ni RVE');
      if (p.lote !== undefined) fail('Texto no admite lote de imágenes');
    } else {
      if (!slug(p.lote) || transfers.has(p.lote) || p.formatoImagen !== 'webp95' ||
          !Array.isArray(p.imagenes) || !p.imagenes.length || !Array.isArray(p.rve)) fail('Lote visual inválido o repetido');
      transfers.add(p.lote);
      const roles = p.imagenes.map(i=>i?.role);
      if (roles.some(r=>typeof r!=='string'||!roleImage(r)) || new Set(roles).size!==roles.length ||
          p.imagenes.some(i=>!Number.isSafeInteger(i.bytes)||i.bytes<=0||!seal(i.sha256))) fail('Manifiesto visual inválido');
      if (!visual && !same([...roles].sort(),rolesDeImagen(rolesDelPaquete(p),p.rve).sort())) fail('Imágenes fuera de alcance');
    }
    if (!visual && !update) {
      if (!Array.isArray(p.pasajes) || !p.pasajes.length) fail('Pasaje ausente');
      const seen = new Set();
      for (const v of p.pasajes) {
        if (!Object.hasOwn(books,v.book) || ![v.chapter,v.startVerse,v.endVerse].every(n=>Number.isInteger(n)&&n>0) || v.endVerse<v.startVerse) fail('Pasaje inválido');
        const key=JSON.stringify(v); if(seen.has(key))fail('Pasaje duplicado'); seen.add(key);
      }
    }
  }
  return {estudios:ids.size,entregas:lote.entregas.length,visuales:transfers.size};
}

// Siempre construye en un worktree nuevo y separado. Nunca escribe refs remotas.
export function prepararLote({lote,base,destino,transferencia,repo=process.cwd()}) {
  const summary = validarLote(lote);
  if (!sha(base) || (summary.visuales && !sha(transferencia))) fail('Se requieren SHA completos');
  const work = path.resolve(destino);
  if (fs.existsSync(work) || !fs.existsSync(path.dirname(work))) fail('Destino de trabajo debe ser nuevo, con padre existente');
  if (work.startsWith(path.resolve(repo)+path.sep) || work===path.resolve(repo)) fail('Worktree debe estar fuera del checkout');
  const run=(cmd,args,cwd=work,encoding='utf8')=>execFileSync(cmd,args,{cwd,encoding,maxBuffer:64*1024*1024});
  const git=(...args)=>run('git',args).trim();
  const gitRepo=(...args)=>run('git',args,repo).trim();
  const blob=(ref,f)=>run('git',['show',ref+':'+f]);
  const beforeJson=(ref,f)=>JSON.parse(blob(ref,f));
  const file=f=>path.join(work,f);
  const afterJson=f=>read(file(f));
  const existsIn=(ref,f)=>!!git('ls-tree',ref,'--',f);
  const commit=message=>git('-c','user.name=bvi-bot','-c','user.email=bvi-bot@users.noreply.github.com','commit','-m',message);
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'bvi-lote-'));
  let added=false, success=false;
  try {
    gitRepo('worktree','add','--detach',work,base); added=true;

    if(lote.infraestructuraBanner){
      const inf=lote.infraestructuraBanner;
      if(inf.base!==base)fail('Base oficial distinta de la infraestructura revisada');
      for(const a of inf.archivos){
        if(git('rev-parse',base+':'+a.ruta)!==a.anterior||git('rev-parse',inf.fuente+':'+a.ruta)!==a.fuente)fail('Blob de infraestructura distinto: '+a.ruta);
        let contenido=blob(inf.fuente,a.ruta);
        if(a.ruta.endsWith('registro-capitulos.spec.ts')){
          // La prueba del estudio previo conserva la expectativa propia de main; se añade solo la regresión de banner.
          const anterior=blob(base,a.ruta);
          const fixture='expect(b.contexto?.[0].sections).toHaveLength(';
          if(!anterior.includes(fixture+'6);')||!contenido.includes(fixture+'4);'))fail('Fixture editorial inesperada');
          contenido=contenido.replace(fixture+'4);',fixture+'6);');
          const inicio=contenido.indexOf("  it('propaga solo banners explícitamente aprobados");
          const fin=contenido.indexOf("  it('rechaza referencias inexistentes",inicio);
          if(inicio<0||fin<inicio||contenido.slice(0,inicio)+contenido.slice(fin)!==anterior)fail('La prueba preexistente de main fue alterada');
        }
        fs.writeFileSync(file(a.ruta),contenido);
      }
      git('add','-A');
      const rows=git('diff','--cached','--name-status','--no-renames').split('\n').filter(Boolean).sort();
      if(!same(rows,inf.archivos.map(a=>'M\t'+a.ruta).sort()))fail('Diff de infraestructura fuera de alcance: '+rows.join('; '));
      commit('BVI: habilitar banners panorámicos aprobados con título incrustado');
      console.log('INFRA_BANNER_VERIFICADA '+JSON.stringify(inf));
    }
    for (const [i,p] of lote.entregas.entries()) {
      const prior=git('rev-parse','HEAD');
      if (git('status','--porcelain','--untracked-files=all')) fail('Candidato no limpio');
      const id=p.id, dir='contenido-editorial/compartidos/'+id+'/', desc='src/lib/data/estudios-compartidos/'+id+'.json';
      const expected=new Map(), edits=new Map(), oldRevisions=beforeJson(prior,index), revised=structuredClone(oldRevisions);
      const visual=p.soloVisual===true, update=p.actualizarTexto===true;
      if (update) {
        const descriptor=beforeJson(prior,desc);
        const manifests=git('ls-tree','-r','--name-only',prior,'--',dir).split('\n').filter(f=>f.endsWith('/formato23.json'));
        for (const t of p.textos) {
          const cards=tarjetasDelRol(descriptor,t.role);
          if(cards.length!==1)fail('Sección ausente o ambigua: '+t.role);
          const matches=manifests.flatMap(f=>beforeJson(prior,f).recursos.filter(e=>e.id===cards[0].id).map(e=>({f,e})));
          if(matches.length!==1)fail('Manifiesto ambiguo');
          const {f,e}=matches[0], target=path.posix.normalize(path.posix.join(path.posix.dirname(f),e.archivo));
          if(!target.startsWith(dir)||e.estado!=='aprobado'||e.sha256!==t.sha256Anterior||hash(blob(prior,target))!==e.sha256)fail('Sello anterior no coincide: '+id+'/'+t.role);
          if(expected.has(target))fail('Original compartido ambiguo');
          if(!edits.has(f))edits.set(f,beforeJson(prior,f));
          edits.get(f).recursos.find(x=>x.id===e.id).sha256=t.sha256;
          expected.set(target,'M'); expected.set(f,'M');
          if(!revised[e.id])fail('Índice activo ausente');
          revised[e.id].markdown=t.markdown;
        }
        expected.set(index,'M');
      } else if (visual) expected.set(desc,'M');
      else {
        expected.set(desc,'A');expected.set(dir+'formato23.json','A');expected.set(index,'M');
        for(const t of p.textos)expected.set(dir+t.role+'.md','A');
        for(const v of p.pasajes){const f='src/lib/data/divisiones/'+books[v.book]+'-'+v.chapter+'.json';expected.set(f,existsIn(prior,f)?'M':'A');}
      }
      for(const image of p.imagenes??[])expected.set('static/images/estudios/'+id+'/'+image.role+'.webp','A');
      // Restore only the exact sealed transfer files, never the whole transfer tree.
      let transferDir;
      if(!p.soloTexto&&!update){
        transferDir='docs/pruebas-transferencia/cargador/'+p.lote+'/';
        if(fs.existsSync(file(transferDir)))fail('Ruta de transferencia ya existe');
        fs.mkdirSync(file(transferDir),{recursive:true});
        for(const n of ['imagenes.json',...p.imagenes.map(x=>x.role+'.webp')]){
          const contents=run('git',['show',transferencia+':'+transferDir+n],work,null);
          fs.writeFileSync(file(transferDir+n),contents,{flag:'wx'});
        }
      }
      const packet=path.join(temp,'entrega-'+i+'.json');
      fs.writeFileSync(packet,JSON.stringify(p));
      execFileSync(process.execPath,['scripts/recibir-paquete.mjs',packet,'--aplicar'],{cwd:work,stdio:'inherit'});
      if(transferDir)fs.rmSync(file(transferDir),{recursive:true});
      if(update){
        for(const [f,m] of edits)if(!same(afterJson(f),m))fail('Manifiesto ajeno modificado');
      } else if(visual){
        if(p.bannerConTitulo===true){const d=afterJson(desc);if(d.bannerConTitulo!==true||d.bannerImage!=='images/estudios/'+id+'/banner.webp')fail('Banner con título no configurado');}
      } else {
        const m=afterJson(dir+'formato23.json');
        if(m.recursos.length!==p.textos.length)fail('Alcance editorial distinto');
        for(const t of p.textos){
          const e=m.recursos.find(x=>x.id===id+'-'+t.role&&x.archivo===t.role+'.md');
          if(!e||e.sha256!==t.sha256||hash(fs.readFileSync(file(dir+e.archivo)))!==t.sha256||e.estado!=='aprobado')fail('Sello editorial incompatible');
          if(Object.hasOwn(revised,e.id))fail('Revisión existente');
          revised[e.id]={markdown:t.markdown,navegacion:e.navegacion,tablas:e.tablas};
        }
        for(const [f] of expected)if(f.startsWith('src/lib/data/divisiones/')){
          const actual=afterJson(f), before=existsIn(prior,f)?beforeJson(prior,f):{...actual,sections:[]};
          if(!same({...actual,sections:actual.sections.filter(x=>x.estudioId!==id)},before))fail('Divisiones ajenas modificadas');
          const incoming=p.pasajes.filter(v=>books[v.book]+'-'+v.chapter+'.json'===path.basename(f));
          const sections=actual.sections.filter(x=>x.estudioId===id);
          if(sections.length!==incoming.length||incoming.some(v=>!sections.some(s=>s.startVerse===v.startVerse&&s.endVerse===v.endVerse)))fail('Divisiones incompletas');
        }
      }
      for(const im of p.imagenes??[]){
        const a=fs.readFileSync(file('static/images/estudios/'+id+'/'+im.role+'.webp'));
        if(a.length!==im.bytes||hash(a)!==im.sha256)fail('Sello visual incompatibile');
      }
      // Compare objects independent of ordering (editorial index is sorted by file).
      const actual=afterJson(index);
      if(!same(Object.keys(actual).sort(),Object.keys(revised).sort())||
         Object.entries(revised).some(([k,v])=>!same(actual[k],v)))fail('Índice editorial alterado fuera de alcance');
      git('add','-A');
      const rows=git('diff','--cached','--name-status','--no-renames').split('\n').filter(Boolean);
      if(rows.length!==expected.size||rows.some(row=>{const [s,f]=row.split('\t');return expected.get(f)!==s}))fail('Diff fuera de alcance: '+rows.join('; '));
      commit('BVI: validar entrega '+id);
    }
    // Squash only the already verified local commits into a single candidate.
    git('reset','--soft',base);
    commit('BVI: candidato lote '+lote.id+' ('+summary.estudios+' estudios)');
    execFileSync(process.execPath,['scripts/editorial.mjs','--check'],{cwd:work,stdio:'inherit'});
    const candidate=git('rev-parse','HEAD');
    if(git('status','--porcelain','--untracked-files=all')||git('rev-parse','HEAD^')!==base)fail('Candidato final inválido');
    success=true;
    return {base,candidate,...summary,destino:work};
  } finally {
    fs.rmSync(temp,{recursive:true,force:true});
    if(added&&!success)gitRepo('worktree','remove','--force',work);
  }
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [manifest,base,work,transferencia,...extra]=process.argv.slice(2);
  if(!manifest||!base||!work||extra.length)fail('Uso: preparar-lote MANIFIESTO BASE_SHA WORKTREE [TRANSFER_SHA]');
  const result=prepararLote({lote:read(manifest),base,destino:work,transferencia});
  console.log('CANDIDATO_LOTE '+JSON.stringify(result));
}
