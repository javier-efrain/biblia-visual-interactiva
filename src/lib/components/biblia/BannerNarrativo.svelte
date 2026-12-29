<script lang="ts">
  import { resolve } from '$app/paths';
  import type { Division } from '../../data/biblia/registro-capitulos';
  type Cabecera = Pick<Division, 'title' | 'bannerConTitulo'> & ({ startVerse: number; endVerse: number } | { referencia: string });
  let { division, estilo, imagen }: { division: Cabecera; estilo: 'Editorial' | 'Minimalista' | 'Banner CSS' | 'Banner imagen'; libro: string; capitulo: number; imagen?: string } = $props();
  let referencia = $derived('referencia' in division ? division.referencia : division.startVerse === division.endVerse ? `Versículo ${division.startVerse}` : `Versículos ${division.startVerse}–${division.endVerse}`);
  let fondo = $derived(imagen ? `${resolve('/').replace(/\/+$/, '')}/${imagen.replace(/^\/+/, '')}` : undefined);
</script>

{#if estilo === 'Banner imagen' && fondo && division.bannerConTitulo === true}
  <h3 class="banner-arte"><img src={fondo} alt={division.title} /></h3>
{:else if estilo === 'Banner CSS' || estilo === 'Banner imagen'}
  <div class="banner-estudio" class:banner-imagen={estilo === 'Banner imagen' && !!fondo} aria-label={division.title}>
    {#if estilo === 'Banner imagen' && fondo}<img class="banner-fondo" src={fondo} alt="" aria-hidden="true" />{/if}
    
    <h3>{division.title}</h3>
    <span class="banner-referencia">{referencia}</span>
  </div>
{:else}
  <h3 class="titulo-division" class:editorial={estilo === 'Editorial'} class:minimalista={estilo === 'Minimalista'}>{division.title}</h3>
{/if}

<style>
  .titulo-division { font-size: 18px; line-height: 1.4; font-weight: 700; color: #397b70; margin: 30px 0 14px; }
  .titulo-division.editorial { text-align: center; font-family: Georgia, 'Times New Roman', serif; font-size: 21px; font-weight: 500; font-style: italic; color: #394d43; margin: 44px 0 24px; }
  .titulo-division.minimalista { font-family: Georgia, 'Times New Roman', serif; font-size: 16px; font-weight: 700; color: inherit; margin: 26px 0 10px; }
  :global(.oscuro) .titulo-division { color: #8ac5ad; }
  :global(.oscuro) .titulo-division.editorial { color: #d6dfd6; }
  :global(.oscuro) .titulo-division.minimalista { color: #e4e8e2; }
  .banner-arte { margin: 30px 0 22px; padding: 0; border: 0; line-height: 0; }
  .banner-arte img { display: block; width: 100%; height: auto; border-radius: 12px; }
  @media (max-width: 600px) { .banner-arte { margin: 24px 0 18px; } }
  .banner-estudio { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 2px; min-height: 28px; margin: 30px 0 22px; padding: 5px 14px; border-radius: 12px; border-left: 4px solid #397b70; background: linear-gradient(115deg, #e5f0e9, #f5f5ed); color: #264b42; }
  .banner-estudio::after { content: '✦'; position: absolute; right: 23px; top: 6px; font-size: 26px; color: #397b7020; pointer-events: none; }
  .banner-estudio h3 { position: relative; z-index: 1; font: 700 clamp(14px, 2.5vw, 17px)/1.15 Georgia, 'Times New Roman', serif; margin: 0; max-width: 96%; }
  .banner-referencia { position: relative; z-index: 1; font-size: 9px; font-weight: 700; letter-spacing: .5px; }
  .banner-referencia { font-size: 9px; font-weight: 500; letter-spacing: 0; }
  .banner-imagen { border-left-color: #a9c6a9; color: #fff; background: #172e2d; min-height: 38px; }
  .banner-fondo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right center; pointer-events: none; }
  .banner-imagen::after { content: ''; inset: 0; background: linear-gradient(90deg, #172e2de8 0%, #172e2db0 48%, #172e2d20 100%); }
  .banner-imagen h3 { max-width: 72%; }
  :global(.oscuro) .banner-estudio:not(.banner-imagen) { background: linear-gradient(115deg, #304b42, #2b3835); color: #e7f1e9; border-left-color: #8ac5ad; }
  @media (max-width: 600px) { .banner-estudio { min-height: 25px; padding: 5px 12px; margin: 24px 0 18px; } .banner-imagen { min-height: 38px; } .banner-imagen h3 { max-width: 78%; } }
</style>
