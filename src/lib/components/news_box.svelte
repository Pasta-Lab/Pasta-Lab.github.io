<script lang='ts'>
  import { onMount, tick } from 'svelte'

  export let items: { date: string, html: string }[]
  export let more: string
  export let title: string

  let list: HTMLUListElement
  let shown = items.length

  const fit = async () => {
    shown = items.length
    await tick()
    if (list.scrollHeight <= list.clientHeight)
      return
    const limit = list.clientHeight - 24
    const entries = [...list.children] as HTMLElement[]
    shown = entries.findIndex(entry => entry.offsetTop + entry.offsetHeight > limit)
  }

  onMount(fit)
</script>

<svelte:window on:resize={fit} />

<div class='flex min-h-0 flex-col gap-2 border-2 border-base-content/10 p-4'>
  <h2 class='text-2xl font-bold'>{title}</h2>
  <ul bind:this={list} class='relative flex min-h-0 flex-1 flex-col gap-2 overflow-hidden'>
    {#each items as { date, html }, index}
      <li class:hidden={index >= shown}>
        <span class='underline'>{date}</span>:
        {@html html}
      </li>
    {/each}
    {#if shown < items.length}
      <li><a href='/news/'>{more}</a></li>
    {/if}
  </ul>
</div>
