<script lang='ts'>
  import Footer from '$lib/components/footer.svelte'
  import Head from '$lib/components/head_static.svelte'
  import Header from '$lib/components/header.svelte'
  import '@fontsource/barlow/400.css'
  import '@fontsource/barlow/400-italic.css'
  import '@fontsource/barlow/700.css'
  import '@fontsource/barlow/700-italic.css'

  import type { LayoutData } from './$types'

  import '../app.pcss'

  export let data: LayoutData
</script>

<Head />

<div class='flex min-h-screen flex-col'>
  <Header path={data.path} />

  <main class='grow'>
    <slot />
  </main>

  <Footer />
</div>
