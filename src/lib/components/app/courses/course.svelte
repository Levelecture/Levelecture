<script lang="ts">
	import LayoutGridIcon from '@lucide/svelte/icons/layout-grid';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import Button from '#components/ui/button/button.svelte';
	import CourseFormDialog from '#components/app/courses/course-form-dialog.svelte';
	import CourseDeleteDialog from '#components/app/courses/course-delete-dialog.svelte';
	import CourseCover from '#components/app/courses/course-cover.svelte';
	import { courseStatusLabels, type Course, type CourseStatus } from '#lib/types/courses.js';

	let {
		courses,
		error,
		onreload,
		onsaved,
		ondeleted
	}: {
		courses: Course[] | null;
		error: string | null;
		onreload: () => void;
		onsaved: (course: Course) => void;
		ondeleted: (id: string) => void;
	} = $props();

	let openCreate = $state(false);
	let editingCourse = $state<Course | null>(null);
	let openEdit = $state(false);
	let deletingCourse = $state<Course | null>(null);
	let openDelete = $state(false);

	function handleEdit(course: Course) {
		editingCourse = course;
		openEdit = true;
	}

	function handleDelete(course: Course) {
		deletingCourse = course;
		openDelete = true;
	}

	const statusColors: Record<CourseStatus, string> = {
		aktif: 'var(--course-cover-blue)',
		selesai: 'var(--course-cover-green)',
		cuti: 'var(--course-cover-gray)'
	};
</script>

<section class="mt-10 pb-10">
	<div class="flex items-center gap-2">
		<LayoutGridIcon class="size-4 text-muted-foreground" />
		<h2 class="text-sm font-medium">Mata Kuliah</h2>
	</div>

	<div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#if error}
			<div
				class="col-span-full flex flex-col items-center gap-3 rounded-lg border border-dashed border-border p-8 text-center"
			>
				<p class="text-sm text-muted-foreground">{error}</p>
				<Button variant="outline" size="sm" onclick={onreload}>Coba lagi</Button>
			</div>
		{:else if courses === null}
			{#each [0, 1, 2, 3] as i (i)}
				<div class="animate-pulse overflow-hidden rounded-lg border border-border">
					<div class="h-28 w-full bg-muted"></div>
					<div class="p-3">
						<div class="h-4 w-2/3 rounded bg-muted"></div>
						<div class="mt-2 h-3 w-1/3 rounded bg-muted"></div>
					</div>
				</div>
			{/each}
		{:else}
			{#each courses as course (course.id)}
				<button
					type="button"
					class="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-border text-left transition-colors hover:border-foreground/20"
					onclick={() => handleEdit(course)}
					oncontextmenu={(e) => {
						e.preventDefault();
						handleDelete(course);
					}}
				>
					<CourseCover cover={course.cover} class="min-h-28 flex-1" />
					<div class="shrink-0 p-3">
						<p class="leading-tight font-semibold">{course.name}</p>
						<div class="mt-1.5 flex items-center gap-2 text-xs">
							<span class="text-muted-foreground">{course.sks} SKS</span>
							<span
								class="inline-flex items-center rounded-full badge-tint px-2 py-0.5 text-xs font-medium text-(--badge-fg)"
								style="--badge-fg: {statusColors[course.status]}"
							>
								{courseStatusLabels[course.status]}
							</span>
							<span class="text-muted-foreground">{course.code}</span>
						</div>
					</div>
				</button>
			{/each}

			<button
				type="button"
				class="flex h-full min-h-43 cursor-pointer items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
				onclick={() => (openCreate = true)}
			>
				<span class="flex items-center gap-1.5 text-sm">
					<PlusIcon class="size-4" />
					Tambah MK
				</span>
			</button>
		{/if}
	</div>
</section>

{#if openCreate}
	<CourseFormDialog bind:open={openCreate} {onsaved} />
{/if}

{#if openEdit && editingCourse}
	<CourseFormDialog bind:open={openEdit} course={editingCourse} {onsaved} />
{/if}

{#if openDelete && deletingCourse}
	<CourseDeleteDialog bind:open={openDelete} course={deletingCourse} {ondeleted} />
{/if}
