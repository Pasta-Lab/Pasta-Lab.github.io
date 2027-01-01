<script lang='ts'>
  import Head from '$lib/components/head.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/join/', title: 'Join Us' }} />

<div class='mx-auto w-full max-w-site py-8'>
  <section class='pb-8 pt-4'>
    <h1 class='text-4xl font-bold'>{data.positions.title}</h1>
    {#if data.positions.html}
      <div class='mt-4 whitespace-pre-line text-lg leading-relaxed text-base-content/80'>{@html data.positions.html}</div>
    {/if}
    <div class='mt-8 flex flex-col gap-4'>
      {#each data.openings as opening}
        <section class='flex flex-col gap-1 border-2 border-base-content/10 p-4'>
          <h2 class='font-bold'>{opening.affiliation}</h2>
          <p>Looking For: {opening.role}</p>
          <p>{@html opening.html}</p>
        </section>
      {/each}
    </div>
  </section>
  {#each [data.apply, data.faq] as section}
    <section class='border-t-2 border-base-content/10 py-8'>
      <h2 class='text-3xl font-bold'>{section.title}</h2>
      {#if section.html}
        <div class='mt-3 whitespace-pre-line leading-relaxed text-base-content/80'>{@html section.html}</div>
      {/if}
    </section>
  {/each}
</div>
