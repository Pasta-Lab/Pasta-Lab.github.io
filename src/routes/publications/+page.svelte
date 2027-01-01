<script lang='ts'>
  import FilterBox from '$lib/components/filter_box.svelte'
  import Head from '$lib/components/head.svelte'
  import SvgIcon from '$lib/components/svg_icon.svelte'

  import type { PageData } from './$types'

  export let data: PageData

  let checked: string[] = []
  $: visible = data.tags.map(tags => checked.length === 0 || tags.some(tag => checked.includes(tag)))
</script>

<Head page={{ path: '/publications/', title: 'Publications' }} />

<div class='mx-auto flex w-full max-w-site flex-col gap-8 py-8 xl:flex-row xl:items-start'>
  <div class='w-full xl:sticky xl:top-8 xl:w-56 xl:flex-none'>
    <FilterBox bind:checked categories={data.categories} />
  </div>
  <div class='flex min-w-0 flex-1 flex-col gap-4'>
    {#each data.papers as paper, index}
      <section class:hidden={!visible[index]} class='flex flex-col gap-1 border-2 border-base-content/10 p-4'>
        <h2 class='text-lg font-extrabold'>{paper.title}</h2>
        <p>{paper.authors}</p>
        {#if paper.award}
          <p class='text-accent'>⭐ {paper.award}</p>
        {/if}
        <div class='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
          <div class='flex flex-wrap gap-x-4 gap-y-1'>
            {#each paper.links as link}
              <a class='inline-flex items-center gap-1' href={link.href} rel='noopener noreferrer' target='_blank'>
                <SvgIcon class='!h-4 !w-4' name='lucide:globe' />
                {link.label}
              </a>
            {/each}
          </div>
          <span class='text-sm text-accent'>{paper.venue}</span>
          <div class='flex flex-wrap justify-end gap-2'>
            {#each paper.tags as tag}
              <span class='badge badge-outline badge-sm'>{tag}</span>
            {/each}
          </div>
        </div>
      </section>
    {/each}
  </div>
</div>
