import { describe, it, expect } from 'vitest';
import { obtenerCapituloBVI, integrarCompartidos, type CapituloBVI } from './registro-capitulos';
describe('Estudios compartidos', () => {
  it('reutiliza las mismas tarjetas y conserva posiciones locales', () => {
    const refs = [['MAT',4,'mat-4-1',2],['MRK',1,'mrk-1-3',12],['LUK',4,'luk-4-1',2]] as const;
    const bloques = refs.map(([book,chapter,id,pos]) => {
      const c = obtenerCapituloBVI(book,chapter)!;
      const b = c.blocks.find(x=>x.divisionId===id)!;
      expect(b.afterVerse).toBe(pos);
      expect(b.central).toHaveLength(10);
      expect(b.contexto?.[0].sections).toHaveLength(6);
      expect(b.central?.[0].sections).toHaveLength(9);
      expect(b.central?.filter(x=>x.type==='rve')).toHaveLength(9);
      expect(b.ensenanza?.[0].editorialId).toBe('ens-tentacion');
      expect(c.devotionals.find(x=>x.divisionId===id)?.devocional?.[0].editorialId).toBe('dev-tentacion');
      expect(c.sections.find(x=>x.id===id)?.bannerImage).toBe('banners/marcos-01-03-banner.webp');
      return {b,d:c.devotionals.find(x=>x.divisionId===id)!};
    });
    for (const x of bloques) {
      expect(x.b.contexto).toBe(bloques[0].b.contexto);
      expect(x.b.central).toBe(bloques[0].b.central);
      expect(x.b.ensenanza).toBe(bloques[0].b.ensenanza);
      expect(x.d.devocional).toBe(bloques[0].d.devocional);
    }
    expect(obtenerCapituloBVI('MRK',1)?.blocks.find(x=>x.divisionId==='mrk-1-1')).toBeDefined();
  });
  it('registra Lucas 1:1–4 con tres recursos y sin devocional', () => {
    const c = obtenerCapituloBVI('LUK',1)!;
    const d = c.sections.find(x=>x.estudioId==='prefacio-historico-lucas')!;
    const b = c.blocks.find(x=>x.divisionId===d.id)!;
    expect([d.startVerse,d.endVerse]).toEqual([1,4]);
    expect([b.contexto?.[0].type,b.central?.[0].type,b.ensenanza?.[0].type]).toEqual(['contexto','exegesis','ensenanza']);
    expect(c.devotionals.some(x=>x.divisionId===d.id)).toBe(false);
  });
  it('rechaza referencias inexistentes y duplicados', () => {
    const c: CapituloBVI={book:'MAT',chapter:4,sections:[{id:'x',title:'x',startVerse:1,endVerse:2,estudioId:'x'}],blocks:[],devotionals:[]};
    expect(()=>integrarCompartidos([c],[])).toThrow('Estudio inexistente');
    expect(()=>integrarCompartidos([], [{id:'x',title:'x'},{id:'x',title:'x'}])).toThrow('Estudio duplicado');
  });
});
