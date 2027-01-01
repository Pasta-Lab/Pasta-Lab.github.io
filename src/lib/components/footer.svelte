<script lang='ts'>
  import Slogan from '$lib/components/slogan.svelte'
  import SvgIcon from '$lib/components/svg_icon.svelte'
  import { footer as footerConfig } from '$lib/config/general'
  import { site } from '$lib/config/site'

  const year = new Date().toJSON().substring(0, 4)
</script>

<footer class='mx-auto w-full max-w-site bg-base-200 p-8 text-sm leading-5 text-base-content/80 shadow-inner'>
  <div class='grid w-full place-items-start gap-y-6'>
    <div class='grid gap-2'>
      <p class='font-medium text-base-content'>{site.title}</p>
      {#if footerConfig.slogan}
        <p><Slogan text={footerConfig.slogan} /></p>
      {/if}
    </div>
    {#if footerConfig.columns}
      <div class='grid w-full auto-cols-fr grid-flow-col gap-x-4'>
        {#each footerConfig.columns as { heading, rows }}
          <div class='grid content-start gap-2'>
            {#if heading}
              <h2 class='flex items-center gap-1 font-semibold text-base-content'>
                {#each heading as { icon, text }}
                  {#if icon}
                    <SvgIcon class='!h-4 !w-4' name={icon} />
                  {/if}
                  {#if text}
                    <span>{text}</span>
                  {/if}
                {/each}
              </h2>
            {/if}
            <div class='flex flex-row flex-wrap gap-x-4 gap-y-2'>
              {#each rows as { icon, parts }}
                <p class='flex items-center gap-2'>
                  {#if icon}
                    <SvgIcon name={icon} />
                  {/if}
                  <span>
                    {#each parts as { link, text }}{#if link}<a class='font-medium' href={link} rel='noopener noreferrer' target='_blank'>{text}</a>{:else}{text}{/if}{/each}
                  </span>
                </p>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    {/if}
    <div class='grid w-full auto-cols-fr grid-flow-col gap-x-4'>
      <div>
        {#if footerConfig.note}
          <p>{footerConfig.note}</p>
        {/if}
        <p>
          Copyright © {footerConfig.since && footerConfig.since !== year ? `${footerConfig.since} - ${year}` : year}
          {site.title}
        </p>
      </div>
      {#if footerConfig.credit}
        <p>
          {#each footerConfig.credit as { link, text }}{#if link}<a class='font-medium' href={link} rel='noopener noreferrer' target='_blank'>{text}</a>{:else}{text}{/if}{/each}
        </p>
      {/if}
    </div>
  </div>
</footer>
