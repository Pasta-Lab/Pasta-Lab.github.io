<script lang='ts'>
  import DataBlocks from '$lib/components/data_blocks.svelte'
  import FilterBox from '$lib/components/filter_box.svelte'
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData

  let checked: string[] = []
  $: visible = data.tags.map(tags => checked.length === 0 || tags.some(tag => checked.includes(tag)))
</script>

<Head page={{ path: '/publications/', title: 'Publications' }} />

<div class='mx-auto flex w-full max-w-site flex-col gap-8 py-8 xl:flex-row xl:items-start'>
  <div class='w-full xl:w-80 xl:flex-none'>
    <FilterBox bind:checked categories={data.categories} />
  </div>
  <DataBlocks blocks={data.blocks} class='min-w-0 flex-1' {visible} />
</div>
