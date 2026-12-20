<script lang='ts'>
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/join/', title: 'Join Us' }} />

<h1>Join Us</h1>

<pre>{JSON.stringify(data, null, 2)}</pre>
