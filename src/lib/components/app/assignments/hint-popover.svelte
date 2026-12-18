<script lang="ts">
	import { Popover } from 'bits-ui';
	import type { Snippet } from 'svelte';

	let { hint, children }: { hint: string; children?: Snippet } = $props();
</script>

<Popover.Root>
	<Popover.Trigger
		openOnHover
		openDelay={200}
		closeDelay={100}
		class="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
	>
		{@render children?.()}
	</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content
			side="top"
			sideOffset={6}
			class="z-50 w-max max-w-xs rounded-md border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md"
		>
			{hint}
			<Popover.Arrow class="text-popover" />
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
