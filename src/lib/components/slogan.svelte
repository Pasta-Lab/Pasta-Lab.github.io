<script lang='ts'>
  export let text: string

  $: parts = text.split(/_([^_]+)_/)
</script>

{#each parts as part, index}{#if index % 2}<span class='underline'>{part}</span>{:else}{part}{/if}{/each}
