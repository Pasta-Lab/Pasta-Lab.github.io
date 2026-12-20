<script lang='ts'>
  import Footer from '$lib/components/footer.svelte'
  import Head from '$lib/components/head_static.svelte'
  import Header from '$lib/components/header.svelte'

  import type { LayoutData } from './$types'

  import '../app.pcss'

  export let data: LayoutData
</script>

<Head />

<Header path={data.path} />

<main>
  <slot />
</main>

<Footer />
