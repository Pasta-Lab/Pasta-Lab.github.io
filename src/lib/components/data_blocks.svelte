<script lang='ts'>
  import type { Field } from '$lib/server/data/blocks'

  export let blocks: Field[][]
  export let visible: boolean[] = []
  let className: string = 'mx-auto max-w-site py-8'
  export { className as class }
</script>

<div class='flex w-full flex-col gap-4 {className}'>
  {#each blocks as fields, index}
    <section class='border-2 border-base-content/10 p-4' class:hidden={visible[index] === false}>
      <ul class='list-disc pl-6'>
        {#each fields as { html, key, text }}
          <li>
            {key}:
            {#if html !== undefined}
              {@html html}
            {:else}
              {text}
            {/if}
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
