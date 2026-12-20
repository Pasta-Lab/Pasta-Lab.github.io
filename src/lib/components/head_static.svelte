<script lang='ts'>
  import Icon from '$lib/components/head_icon.svelte'
  import { head } from '$lib/config/general'
</script>

<svelte:head>
  {#if head.me}
    {#each head.me as href}
      <link {href} rel='me' />
    {/each}
  {/if}
</svelte:head>

<Icon />
