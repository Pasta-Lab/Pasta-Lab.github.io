<script lang='ts'>
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/news/', title: 'News' }} />

<h1>News</h1>

<pre>{JSON.stringify(data, null, 2)}</pre>
