<script lang="ts">
import {renderMarkdown} from '../../editorial/markdown.mjs';
import {renderEditorial} from '../../editorial/formato.mjs';
let {markdown,formato23=false,seleccion,tablas='tabla'}:{markdown:string;formato23?:boolean;seleccion?:string;tablas?:'tabla'|'tarjetas'}=$props();
let html=$derived(formato23 ? renderEditorial(markdown,seleccion,tablas) : renderMarkdown(markdown));
</script>
<div class="editorial">{@html html}</div>
<style>
.editorial{--editorial-acento:#397b70;--editorial-dorado:#b68c4c;font:17px/1.75 Georgia,serif;overflow-wrap:anywhere;color:inherit}
.editorial :global(p){margin:0 0 1.05em;white-space:pre-line}
.editorial :global(strong){font-weight:700}
.editorial :global(em){font-style:italic}
.editorial :global(h3),.editorial :global(h4),.editorial :global(h5),.editorial :global(h6){line-height:1.35;margin:1.5em 0 .6em;font-weight:700}
.editorial :global(h3){font-size:1.22em}
.editorial :global(h4){font-size:1.08em;border-inline-start:3px solid var(--editorial-acento);padding-inline-start:.65em}
.editorial :global(h5),.editorial :global(h6){font-size:1em}
.editorial :global(h3:first-child),.editorial :global(h4:first-child){margin-top:0}
.editorial :global(ul),.editorial :global(ol){margin:.45em 0 1.15em;padding-inline-start:1.5em}
.editorial :global(li){padding-inline-start:.2em;margin:.45em 0;line-height:1.65}
.editorial :global(li::marker){color:var(--editorial-acento);font-weight:700}
.editorial :global(li > ul),.editorial :global(li > ol){margin:.4em 0}
.editorial :global(aside),.editorial :global(blockquote){margin:1.2em 0;padding:.85em 1em;border-inline-start:3px solid var(--editorial-acento);background:color-mix(in srgb,currentColor 5%,transparent);border-radius:7px}
.editorial :global(aside > :last-child),.editorial :global(blockquote > :last-child){margin-bottom:0}
.editorial :global(blockquote){font-style:italic}
.editorial :global(.editorial-palabra){font-size:1.1em}
.editorial :global(.editorial-verdad-central),.editorial :global(.editorial-recordar){border-color:var(--editorial-dorado);background:color-mix(in srgb,var(--editorial-dorado) 10%,transparent)}
.editorial :global(hr){height:1px;border:0;background:color-mix(in srgb,currentColor 16%,transparent);margin:1.6em 0}
.editorial :global(code){font: .88em/1.5 ui-monospace,monospace;background:color-mix(in srgb,currentColor 7%,transparent);padding:.1em .25em;border-radius:3px;overflow-wrap:anywhere}
.editorial :global(.tabla-editorial){overflow-x:auto;margin:1.1em 0}
.editorial :global(table){border-collapse:collapse;width:100%;table-layout:fixed;font-size:.85em;line-height:1.45;min-width:260px}
.editorial :global(th),.editorial :global(td){border:1px solid #87958b;text-align:start;overflow-wrap:anywhere;word-break:normal;hyphens:auto;vertical-align:top;padding:.55em}
.editorial :global(th){background:color-mix(in srgb,currentColor 7%,transparent)}
.editorial :global(a){color:inherit;text-decoration:underline;text-underline-offset:.15em}
.editorial :global(.profundizacion-editorial){font-size:.9em}
.editorial :global(summary){cursor:pointer;font:600 14px/1.5 Arial,sans-serif;color:var(--editorial-acento)}
.editorial :global(.cita-editorial){border:0;background:transparent;color:#28695c;cursor:pointer;font:700 16px Arial,sans-serif;padding:3px 5px;text-decoration:underline}
.editorial :global(.fuente-editorial){box-sizing:border-box;width:min(420px,calc(100% - 32px));padding:20px;border:1px solid #d7e5dc;border-radius:12px;background:white;color:#273e35;box-shadow:0 8px 30px #142b2840}
.editorial :global(.fuente-editorial button){cursor:pointer;padding:8px 14px}
.editorial :global(.nota-titulo),.editorial :global(.etiqueta-tabla){display:block;font:600 13px/1.4 Arial,sans-serif;opacity:.8;margin-bottom:6px}
.editorial :global(.tarjetas-tabla){display:grid;gap:12px}
.editorial :global(.fila-tabla){border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:12px;padding:14px;display:grid;gap:12px;overflow-wrap:normal}
.editorial :global(.celda-tabla + .celda-tabla){border-top:1px solid color-mix(in srgb,currentColor 15%,transparent);padding-top:10px;font-weight:600}
.editorial :global(.celda-tabla + .celda-tabla .etiqueta-tabla){font-weight:400}
@media(max-width:480px){.editorial{font-size:16px;line-height:1.72}.editorial :global(aside),.editorial :global(blockquote){padding:.75em .85em}}
</style>
