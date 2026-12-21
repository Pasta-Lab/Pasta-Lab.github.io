<script lang='ts'>
  export let categories: { id: string, label: string }[]
  export let checked: string[]

  const all = (event: Event) => {
    checked = []
    ;(event.currentTarget as HTMLInputElement).checked = true
  }
</script>

<div class='sticky top-8 flex flex-col gap-2 border-2 border-base-content/10 p-4'>
  <label class='label cursor-pointer justify-start gap-2'>
    <input checked={checked.length === 0} class='checkbox checkbox-sm' on:change={all} type='checkbox' />
    <span class='label-text'>All</span>
  </label>
  {#each categories as { id, label }}
    <label class='label cursor-pointer justify-start gap-2'>
      <input bind:group={checked} class='checkbox checkbox-sm' type='checkbox' value={id} />
      <span class='label-text'>{label}</span>
    </label>
  {/each}
</div>
