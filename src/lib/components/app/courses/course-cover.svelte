<script lang="ts">
	import { cn } from '#lib/utils.js';

	let { cover, class: className }: { cover?: string | null; class?: string } = $props();
</script>

{#if cover?.startsWith('var(')}
	<div class={cn('h-28 w-full bg-(--course-cover)', className)} style:--course-cover={cover}></div>
{:else if cover}
	<img src={cover} alt="" class={cn('h-28 w-full object-cover', className)} />
{:else}
	<div class={cn('h-28 w-full bg-muted', className)}></div>
{/if}
