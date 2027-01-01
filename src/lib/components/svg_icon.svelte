<script lang='ts'>
  import icons from '$data/generated/icons.json'

  export let name: string
  let className: string = ''
  export { className as class }
  $: icon = (icons as Record<string, { body: string, height: number, width: number }>)[name]
</script>

<svg aria-hidden='true' class='h-[19px] w-[19px] {className}' viewBox='0 0 {icon.width} {icon.height}'>{@html icon.body}</svg>
