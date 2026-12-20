<script lang='ts'>
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/research/', title: 'Research' }} />

<h1>Research</h1>

<pre>{JSON.stringify(data, null, 2)}</pre>
