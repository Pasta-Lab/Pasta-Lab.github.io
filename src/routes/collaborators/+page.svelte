<script lang='ts'>
  import Head from '$lib/components/head.svelte'
  import { collaborators } from '$lib/config/general'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/collaborators/', title: 'Collaborators' }} />

<div class='mx-auto w-full max-w-site py-8'>
  <section class='pb-8 pt-4'>
    <h1 class='text-4xl font-bold'>Collaborators</h1>
    {#if collaborators.line}
      <p class='mt-4 text-lg leading-relaxed text-base-content/80'>{collaborators.line}</p>
    {/if}
    {#if data.contact}
      <p class='mt-4 whitespace-pre-line text-lg leading-relaxed text-base-content/80'>{@html data.contact}</p>
    {/if}
  </section>
  {#each collaborators.sections ?? [] as section, index}
    <section class='py-8 {index > 0 ? "border-t-2 border-base-content/10" : ""}'>
      <div class='mb-8'>
        <h2 class='text-3xl font-bold'>{section.title}</h2>
        {#if section.line}
          <p class='mt-3 leading-relaxed text-base-content/80'>{section.line}</p>
        {/if}
      </div>
      <ul class='grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4'>
        {#each section.items as item}
          <li>
            <a class='card group flex h-full flex-col items-start gap-1 border-2 border-base-content/10 p-6 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow' href={item.link} rel='noopener noreferrer' target='_blank'>
              {#if item.mark}
                <span aria-hidden='true' class='mb-3 flex h-[46px] items-center font-mono text-2xl font-semibold text-accent'>{item.mark}</span>
              {:else if item.logo}
                <span aria-hidden='true' class='mb-3 block h-[46px] w-full bg-base-content/80 transition-colors group-hover:bg-accent' style='mask: url({item.logo.src}) left center / auto {item.logo.size}px no-repeat; -webkit-mask: url({item.logo.src}) left center / auto {item.logo.size}px no-repeat'></span>
              {/if}
              <span class='font-semibold'>{item.name}</span>
              {#if item.where}
                <span class='text-sm text-base-content/60'>{item.where}</span>
              {/if}
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
