<script lang='ts'>
  import SvgIcon from '$lib/components/svg_icon.svelte'
  import { header as headerConfig } from '$lib/config/general'
  import { site } from '$lib/config/site'

  export let path: string
</script>

<header class='mx-auto w-full max-w-site border-b-2 border-base-content/10'>
  <div class='navbar'>
    <div class='flex-1'>
      <a class='btn btn-ghost whitespace-nowrap text-lg normal-case' href='/'>
        {#if headerConfig.logo}
          <img alt='' height={headerConfig.logo.height} src={headerConfig.logo.src} width={headerConfig.logo.width} />
        {/if}
        {site.title}
      </a>
      {#if headerConfig.nav}
        <nav>
          <ul class='menu menu-horizontal p-0'>
            {#each headerConfig.nav as { link, text }}
              <li><a aria-current={link === path ? 'page' : undefined} class='whitespace-nowrap aria-[current=page]:font-bold' href={link}>{text}</a></li>
            {/each}
          </ul>
        </nav>
      {/if}
    </div>
    <div class='flex-none'>
      {#if headerConfig.affiliations}
        {#each headerConfig.affiliations as { alt, height, link, src, width }}
          <a class='btn btn-ghost px-2' href={link} rel='noopener noreferrer' target='_blank'>
            <img {alt} {height} {src} {width} />
          </a>
        {/each}
      {/if}
      {#if headerConfig.github}
        <a aria-label='{site.title} on GitHub' class='btn btn-square btn-ghost' href={headerConfig.github} rel='noopener noreferrer' target='_blank'>
          <SvgIcon name='lucide:github' />
        </a>
      {/if}
      <button aria-label='Switch theme' class='btn btn-square btn-ghost' data-theme-toggle type='button'>
        <SvgIcon class='dark:hidden' name='heroicons:sun' />
        <SvgIcon class='hidden dark:block' name='heroicons:moon' />
      </button>
    </div>
  </div>
</header>
