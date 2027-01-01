<script lang='ts'>
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/news/', title: 'News' }} />

<div class='mx-auto flex w-full max-w-site flex-col gap-4 py-8'>
  {#each data.items as item}
    <section class='flex flex-col gap-1 border-2 p-4 {item.pinned ? "border-accent" : "border-base-content/10"}'>
      <p>{@html item.html}</p>
      <div class='grid grid-cols-[1fr_auto_1fr]'>
        <span class='col-start-2 text-sm text-accent'>{item.date}</span>
      </div>
    </section>
  {/each}
</div>
