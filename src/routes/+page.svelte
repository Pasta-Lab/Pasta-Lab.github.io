<script lang='ts'>
  import Head from '$lib/components/head.svelte'
  import NewsBox from '$lib/components/news_box.svelte'
  import Profile from '$lib/components/index_profile.svelte'
  import SvgIcon from '$lib/components/svg_icon.svelte'
  import { home } from '$lib/config/general'

  import type { PageData } from './$types'

  export let data: PageData
</script>

<Head />

<div class='mx-auto flex w-full max-w-site flex-col gap-8 py-8 xl:flex-row'>
  <div class='mx-auto flex w-full max-w-screen-md flex-col gap-8 xl:sticky xl:top-8 xl:max-h-[calc(100vh-4rem)] xl:w-80 xl:flex-none'>
    <Profile />
    {#if home.news && data.news.length}
      <NewsBox items={data.news} more={home.more ?? ''} title={home.news} />
    {/if}
  </div>
  <div class='mx-auto flex w-full max-w-screen-md flex-col gap-8 xl:mx-0'>
    {#if data.sections.length}
      <div class='flex flex-col gap-8 border-2 border-base-content/10 p-12'>
        {#each data.sections as { html, title }}
          <section>
            <h2 class='mb-2 text-3xl font-bold'>{title}</h2>
            <div class='prose max-w-none'>
              {@html html}
            </div>
          </section>
        {/each}
      </div>
    {/if}
    {#if data.people.length || data.former.length}
      <div class='flex flex-col gap-8 border-2 border-base-content/10 p-8'>
        {#each [{ members: data.people, title: home.people }, { members: data.former, title: home.former }] as { members, title }}
          {#if members.length}
            <section>
              <h2 class='mb-4 text-2xl font-bold'>{title}</h2>
              <div class='grid grid-cols-2 gap-8 sm:grid-cols-3'>
                {#each members as { links, name, photo, title: role }}
                  <div class='flex flex-col items-center gap-1 text-center'>
                    <div class='avatar mb-2'>
                      <div class='w-24 rounded-full'>
                        <img alt={name} src={photo} />
                      </div>
                    </div>
                    <p class='font-semibold'>{name}</p>
                    {#if role}
                      <p class='text-sm opacity-75'>{role}</p>
                    {/if}
                    {#if links.length}
                      <div class='flex gap-1'>
                        {#each links as { icon, label, link }}
                          <a aria-label={label} class='btn btn-square btn-ghost btn-sm' href={link} rel='noopener noreferrer' target='_blank'>
                            <SvgIcon name={icon} />
                          </a>
                        {/each}
                      </div>
                    {/if}
                  </div>
                {/each}
              </div>
            </section>
          {/if}
        {/each}
      </div>
    {/if}
    {#if data.contact}
      <section class='border-2 border-base-content/10 p-8'>
        <h2 class='mb-2 text-2xl font-bold'>{data.contact.title}</h2>
        <div class='prose max-w-none'>
          {@html data.contact.html}
        </div>
      </section>
    {/if}
  </div>
</div>
