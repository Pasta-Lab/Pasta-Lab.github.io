<script lang='ts'>
  import DataBlocks from '$lib/components/data_blocks.svelte'
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/research/', title: 'Research' }} />

<DataBlocks blocks={data.blocks} />
