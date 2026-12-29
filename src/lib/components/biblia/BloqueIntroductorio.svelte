<script lang="ts">
  import BannerNarrativo from './BannerNarrativo.svelte';
  import RecursosBloque from './RecursosBloque.svelte';
  import { visibleEnModo, type BloqueIntroductorio, type ModoIntroduccion } from '../../data/biblia/bloques-introductorios';
  let { bloque, modo, estilo, libro, capitulo }: {
    bloque: BloqueIntroductorio;
    modo: ModoIntroduccion;
    estilo: 'Editorial' | 'Minimalista' | 'Banner CSS' | 'Banner imagen';
    libro: string;
    capitulo: number;
  } = $props();
</script>

{#if visibleEnModo(bloque, modo)}
  <section class="introduccion-editorial" data-introduccion={bloque.id} aria-label={bloque.title}>
    <BannerNarrativo division={bloque} {estilo} {libro} {capitulo} imagen={bloque.bannerImage} />
    {#if modo === 'Estudio'}
      <RecursosBloque posicion="inicio" tarjetas={bloque.contexto} />
      <RecursosBloque posicion="centro" tarjetas={bloque.central} />
      <RecursosBloque posicion="final" tarjetas={bloque.ensenanza} />
    {:else if modo === 'Devocional'}
      <RecursosBloque posicion="final" tarjetas={bloque.devocional} />
    {/if}
  </section>
{/if}

<style>
  .introduccion-editorial {
    margin: 0 0 24px;
    border-bottom: 1px solid #397b7040;
    padding-bottom: 6px;
  }
</style>
