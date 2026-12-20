<script lang='ts'>
  import { footer as footerConfig } from '$lib/config/general'
  import { site } from '$lib/config/site'

  const year = new Date().toJSON().substring(0, 4)
</script>

<footer>
  {#if footerConfig.nav}
    <nav>
      <ul>
        {#each footerConfig.nav as { link, text }}
          <li><a href={link}>{text}</a></li>
        {/each}
      </ul>
    </nav>
  {/if}
  <p>
    Copyright © {footerConfig.since && footerConfig.since !== year ? `${footerConfig.since} - ${year}` : year}
    {site.title}
  </p>
</footer>
