<script lang='ts'>
  const files = [
    '/assets/brand/mark-512.webp',
    '/assets/brand/hero-poster.webp',
    '/assets/brand/hero-loop-sheet.webp',
    '/assets/brand/social-card.png',
    '/assets/brand/favicon-180.png',
    ...Object.keys(import.meta.glob('/static/assets/emoji/*.webp')).map(path => path.replace('/static', '')),
  ]
</script>

<div class='mx-auto grid w-full max-w-site grid-cols-2 gap-8 p-8 sm:grid-cols-3 lg:grid-cols-4'>
  {#each files as file}
    <figure class='flex flex-col items-center gap-2 border-2 border-base-content/10 p-4'>
      <img alt={file} class='h-32 w-auto object-contain' src={file} />
      <figcaption class='break-all text-center text-xs'>{file}</figcaption>
    </figure>
  {/each}
</div>
