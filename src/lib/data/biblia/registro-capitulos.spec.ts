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
      expect(b.contexto?.[0].sections).toHaveLength(4);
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
  it('comparte el nuevo bautismo de Jesús en los tres sinópticos sin tarjetas históricas', () => {
    const refs = [['MAT',3,13,17,15],['MRK',1,9,11,10],['LUK',3,21,22,21]] as const;
    const bloques = refs.map(([book,chapter,start,end,after]) => {
      const c = obtenerCapituloBVI(book,chapter)!;
      const d = c.sections.find(x=>x.estudioId==='bautismo-de-jesus')!;
      expect([d.startVerse,d.endVerse]).toEqual([start,end]);
      if(book==='MRK') expect(d.id).toBe('mrk-1-2');
      const blocks = c.blocks.filter(x=>x.divisionId===d.id);
      expect(blocks).toHaveLength(1);
      const b=blocks[0];
      expect(b.afterVerse).toBe(after);
      expect(b.contexto?.[0].id).toBe('bautismo-de-jesus-contexto');
      expect(b.central?.[0].id).toBe('bautismo-de-jesus-exegesis');
      expect(b.ensenanza?.[0].id).toBe('bautismo-de-jesus-ensenanza');
      expect(c.devotionals.some(x=>x.divisionId===d.id)).toBe(false);
      return b;
    });
    for(const b of bloques){
      expect(b.contexto).toBe(bloques[0].contexto);
      expect(b.central).toBe(bloques[0].central);
      expect(b.ensenanza).toBe(bloques[0].ensenanza);
    }
  });
  it('registra Lucas 1:1–4 con tres recursos y sin devocional', () => {
    const c = obtenerCapituloBVI('LUK',1)!;
    const d = c.sections.find(x=>x.estudioId==='prefacio-historico-lucas')!;
    const b = c.blocks.find(x=>x.divisionId===d.id)!;
    expect([d.startVerse,d.endVerse]).toEqual([1,4]);
    expect([b.contexto?.[0].type,b.central?.[0].type,b.ensenanza?.[0].type]).toEqual(['contexto','exegesis','ensenanza']);
    expect(c.devotionals.some(x=>x.divisionId===d.id)).toBe(false);
  });
  it('propaga solo banners explícitamente aprobados con título incrustado, también en paralelos', () => {
    const mk = (book: string, override = false): CapituloBVI => ({
      book, chapter: 1, sections: [
        {id:'x',startVerse:1,endVerse:1,title:'x',estudioId:'con-titulo',...(override?{bannerImage:'local.webp'}:{})},
        {id:'y',startVerse:2,endVerse:2,title:'y',estudioId:'normal'},
        {id:'z',startVerse:3,endVerse:3,title:'z',estudioId:'sin-imagen'}
      ],blocks:[],devotionals:[]
    });
    const cs=[mk('LUK'),mk('MAT'),mk('MRK',true)];
    integrarCompartidos(cs,[
      {id:'con-titulo',title:'x',bannerImage:'arte.webp',bannerConTitulo:true},
      {id:'normal',title:'y',bannerImage:'normal.webp'},
      {id:'sin-imagen',title:'z'}
    ]);
    for (const c of cs.slice(0,2)) {
      expect(c.sections[0].bannerImage).toBe('arte.webp');
      expect(c.sections[0].bannerConTitulo).toBe(true);
      expect(c.sections[1].bannerConTitulo).toBeUndefined();
      expect(c.sections[2].bannerConTitulo).toBeUndefined();
    }
    expect(cs[2].sections[0].bannerImage).toBe('local.webp');
    expect(cs[2].sections[0].bannerConTitulo).toBeUndefined();
  });
  it('rechaza referencias inexistentes y duplicados', () => {
    const c: CapituloBVI={book:'MAT',chapter:4,sections:[{id:'x',title:'x',startVerse:1,endVerse:2,estudioId:'x'}],blocks:[],devotionals:[]};
    expect(()=>integrarCompartidos([c],[])).toThrow('Estudio inexistente');
    expect(()=>integrarCompartidos([], [{id:'x',title:'x'},{id:'x',title:'x'}])).toThrow('Estudio duplicado');
  });
});
