<script lang='ts'>
  import Slogan from '$lib/components/slogan.svelte'
  import SvgIcon from '$lib/components/svg_icon.svelte'
  import { profile } from '$lib/config/general'
  import { site } from '$lib/config/site'
</script>

<div
  class='card card-body flex flex-none flex-col items-center gap-2 border-base-content/10 p-4 xl:border-2 xl:py-4'>
  {#if profile.logo}
    <figure class='mx-auto'>
      <img alt={site.title} class='h-auto w-24 md:w-32' height={profile.logo.height} src={profile.logo.src} width={profile.logo.width} />
    </figure>
  {/if}
  <div class='flex flex-col gap-2 text-center'>
    <h2 class='mb-2 mt-0 text-2xl font-bold'>{site.title}</h2>
    {#if profile.line}
      <p class='opacity-75'>{profile.line}</p>
    {/if}
    {#if site.subtitle}
      <p class='opacity-75'><Slogan text={site.subtitle} /></p>
    {/if}
    {#if profile.links}
      <div class='flex flex-wrap justify-center gap-1'>
        {#each profile.links as { icon, link, text }}
          <a class='btn btn-ghost btn-sm gap-2 normal-case' href={link} rel='noopener noreferrer' target='_blank'>
            {#if icon}
              <SvgIcon name={icon} />
            {/if}
            {text}
          </a>
        {/each}
      </div>
    {/if}
  </div>
</div>
