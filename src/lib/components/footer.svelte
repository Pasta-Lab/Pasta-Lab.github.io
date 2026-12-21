<script lang='ts'>
  import SvgIcon from '$lib/components/svg_icon.svelte'
  import { footer as footerConfig } from '$lib/config/general'
  import { site } from '$lib/config/site'

  const year = new Date().toJSON().substring(0, 4)
</script>

<footer class='w-full bg-base-300 p-8 text-sm leading-5 text-base-content/80 shadow-inner'>
  <div class='mx-auto grid w-full max-w-screen-md place-items-start gap-y-6'>
    <div class='grid gap-2'>
      <a class='flex items-center gap-2 font-medium text-base-content' href='/'>
        {#if footerConfig.logo}
          <img alt='' height={footerConfig.logo.height} src={footerConfig.logo.src} width={footerConfig.logo.width} />
        {/if}
        <span>{site.title}</span>
      </a>
      {#if footerConfig.slogan}
        <p>{footerConfig.slogan}</p>
      {/if}
    </div>
    {#if footerConfig.columns}
      <div class='grid w-full auto-cols-fr grid-flow-col gap-x-4'>
        {#each footerConfig.columns as { heading, rows }}
          <div class='grid content-start gap-2'>
            {#if heading}
              <h2 class='font-semibold text-base-content'>{heading}</h2>
            {/if}
            <div class='flex flex-row flex-wrap gap-x-4 gap-y-2'>
              {#each rows as { icon, parts }}
                <p class='flex items-center gap-2'>
                  {#if icon}
                    <SvgIcon name={icon} />
                  {/if}
                  <span>
                    {#each parts as { link, text }}{#if link}<a class='font-medium text-base-content' href={link} rel='noopener noreferrer' target='_blank'>{text}</a>{:else}{text}{/if}{/each}
                  </span>
                </p>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    {/if}
    <div>
      {#if footerConfig.note}
        <p>{footerConfig.note}</p>
      {/if}
      <p>
        Copyright © {footerConfig.since && footerConfig.since !== year ? `${footerConfig.since} - ${year}` : year}
        {site.title}
      </p>
    </div>
  </div>
</footer>
