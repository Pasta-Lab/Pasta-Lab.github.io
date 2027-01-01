<script lang='ts'>
  import type { PageData } from './$types'

  export let data: PageData

  const backgrounds = [
    { background: 'bg-base-100', label: 'light page', theme: 'light' },
    { background: 'bg-base-300', label: 'light footer', theme: 'light' },
    { background: 'bg-base-100', label: 'dark page', theme: 'dark' },
    { background: 'bg-base-300', label: 'dark footer', theme: 'dark' },
  ]
</script>

<div class='mx-auto grid w-full max-w-site gap-1 py-8 text-sm'>
  <div class='grid grid-cols-[7rem_repeat(4,1fr)] gap-1 font-bold'>
    <span></span>
    {#each backgrounds as { label }}
      <span>{label}</span>
    {/each}
  </div>
  {#each data.themes as { colors, name }}
    <div class='grid grid-cols-[7rem_repeat(4,1fr)] items-stretch gap-1'>
      <span class='font-bold'>{name}</span>
      {#each backgrounds as { background, theme }}
        <div class='flex flex-wrap gap-x-2 p-1 text-base-content {background}' data-theme={theme}>
          {#each colors as { key, value }}
            <span class='font-medium' style='color:{value}'>{key.slice(0, 3)}</span>
          {/each}
        </div>
      {/each}
    </div>
  {/each}
</div>
