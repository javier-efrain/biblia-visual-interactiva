import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
import { rolesDelPaquete, rolesDeImagen, rolesEditoriales } from './roles-editoriales.mjs';
const [metadata,source,out]=process.argv.slice(2);if(!metadata||!source||!out||fs.existsSync(out))throw Error('Uso: estudio:preparar -- metadatos.json originales/ salida-nueva/');
const p=JSON.parse(fs.readFileSync(metadata,'utf8')),hash=a=>createHash('sha256').update(a).digest('hex'),kinds=Object.keys(rolesEditoriales),slug=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const visual=p.soloVisual===true;
if(visual&&(p.soloTexto===true||p.textos!==undefined||!Array.isArray(p.originales)||!p.originales.length||new Set(p.originales.map(x=>x.role)).size!==p.originales.length||p.originales.some(x=>!['banner',...kinds].includes(x.role)&&!/^rve-(0[1-9]|[1-3][0-9]|40)$/.test(x.role))))throw Error('Metadatos visuales inválidos');
if(!slug(p.id)||(p.soloTexto!==true&&!slug(p.lote))||p.aprobado!==true||!Array.isArray(p.rve)||(!visual&&p.soloTexto!==true&&!p.rve.length)||p.rve.length>40)throw Error('Metadatos inválidos');
if(p.soloTexto===true&&p.rve.length)throw Error('Paquete textual sin RVE');
const editorial=visual?[]:rolesDelPaquete(p);
const roles=visual?p.originales.map(x=>x.role):p.soloTexto===true?[]:rolesDeImagen(editorial,p.rve);
const sealed=(role,ext,list)=>{const a=fs.readFileSync(path.join(source,role+'.'+ext)),m=list?.find(x=>x.role===role);if(!m||m.sha256!==hash(a))throw Error('Original no coincide con aprobación: '+role);return a};
const texts=visual?undefined:editorial.map(role=>{const a=sealed(role,'md',p.textos);return {role,markdown:new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(a),sha256:hash(a)}});
for(const role of roles)sealed(role,'png',p.originales);
fs.mkdirSync(out);try{const images=roles.map(role=>{const a=sealed(role,'png',p.originales),target=path.join(out,role+'.webp');execFileSync('cwebp',['-quiet','-q','95','-m','6','-o',target,'--',path.join(source,role+'.png')]);execFileSync('webpinfo',['-quiet',target]);const b=fs.readFileSync(target);return {role,bytes:b.length,sha256:hash(b),originalSha256:hash(a)}});const {originales,...meta}=p;fs.writeFileSync(path.join(out,'paquete.json'),JSON.stringify({...meta,versionPaquete:1,formatoImagen:'webp95',textos:texts,imagenes:images},null,2)+'\n');if(roles.length)execFileSync('zip',['-q','imagenes.zip',...roles.map(x=>x+'.webp')],{cwd:out});console.log('Paquete preparado: '+out)}catch(e){fs.rmSync(out,{recursive:true,force:true});throw e}
