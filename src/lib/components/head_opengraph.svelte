<script lang='ts'>
  import { social } from '$lib/config/icon'
  import { site } from '$lib/config/site'

  export let page: undefined | Urara.Page
</script>

<svelte:head>
  <meta content={site.title} property='og:site_name' />
  <meta content={site.lang} property='og:locale' />
  <meta content='website' property='og:type' />
  <meta content={site.protocol + site.domain + social.src} property='og:image' />
  <meta content='summary_large_image' name='twitter:card' />
  <meta content={site.description} property='og:description' />
  {#if page}
    <meta content={page.title ?? page.path.slice(1)} property='og:title' />
    <meta content={site.protocol + site.domain + page.path} property='og:url' />
  {:else}
    <meta content={site.title} property='og:title' />
    <meta content={site.protocol + site.domain} property='og:url' />
  {/if}
</svelte:head>
