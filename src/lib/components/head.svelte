<script lang='ts'>
  import { dev } from '$app/environment'
  import OpenGraph from '$lib/components/head_opengraph.svelte'
  import { head } from '$lib/config/general'
  import { site } from '$lib/config/site'

  // eslint-disable-next-line no-undef-init -- Svelte uses this default to make the prop optional
  export let page: undefined | Urara.Page = undefined
</script>

<svelte:head>
  <meta content={site.author?.name} name='author' />
  <meta content={site.description} name='description' />
  <meta content={site.keywords?.join(', ')} name='keywords' />
  {#if page}
    <title>{page.title ?? page.path.slice(1)} | {site.title}</title>
    <link href={site.protocol + site.domain + page.path} rel='canonical' />
  {:else}
    <title>{site.title}</title>
    <link href={site.protocol + site.domain} rel='canonical' />
  {/if}
  {#if head.custom}
    {#each head.custom({ dev, page }) as tag}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- configured trusted head markup -->
      {@html tag}
    {/each}
  {/if}
</svelte:head>

<OpenGraph {page} />
