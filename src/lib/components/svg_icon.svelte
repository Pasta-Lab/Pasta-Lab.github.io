<script lang='ts'>
  import { svg } from '$lib/config/icon'

  export let name: string
  let className: string = ''
  export { className as class }
</script>

<svg aria-hidden='true' class='h-[19px] w-[19px] fill-current {className}' viewBox={svg[name].viewBox}><path d={svg[name].path} /></svg>
