<script lang='ts'>
  import Head from '$lib/components/head.svelte'
  import SvgIcon from '$lib/components/svg_icon.svelte'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head page={{ path: '/projects/', title: 'Projects' }} />

<div class='mx-auto flex w-full max-w-site flex-col gap-4 py-8'>
  {#each data.projects as project}
    <section class='flex flex-col gap-2 border-2 border-base-content/10 p-4'>
      <h2 class='text-3xl font-extrabold'>{project.title}</h2>
      {#if project.authors}
        <p>{project.authors}</p>
      {/if}
      <p class='text-base-content/60'>{@html project.tagline}</p>
      <div class='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
        <span class='col-start-2 text-sm text-accent'>{project.year}</span>
        <div class='flex flex-wrap justify-end gap-2'>
          {#each project.tags as tag}
            <span class='badge badge-outline badge-sm'>{tag}</span>
          {/each}
        </div>
      </div>
      {#if project.description}
        <div class='prose max-w-none'>{@html project.description}</div>
      {/if}
      {#if project.links.length}
        <div class='flex flex-wrap gap-x-4 gap-y-1'>
          {#each project.links as link}
            <a class='inline-flex items-center gap-1' href={link.href} rel='noopener noreferrer' target='_blank'>
              <SvgIcon class='!h-4 !w-4' name='lucide:globe' />
              {link.label}
            </a>
          {/each}
        </div>
      {/if}
      {#if project.partners}
        <p>Done in collaboration with: {project.partners}</p>
      {/if}
    </section>
  {/each}
</div>
