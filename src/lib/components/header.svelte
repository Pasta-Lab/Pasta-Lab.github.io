<script lang='ts'>
  import { header as headerConfig } from '$lib/config/general'
  import { site } from '$lib/config/site'

  export let path: string
</script>

<header>
  <a href='/'>{site.title}</a>
  {#if headerConfig.nav}
    <nav>
      <ul>
        {#each headerConfig.nav as { link, text }}
          <li><a aria-current={link === path ? 'page' : undefined} href={link}>{text}</a></li>
        {/each}
      </ul>
    </nav>
  {/if}
</header>
