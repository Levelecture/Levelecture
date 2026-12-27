<script lang="ts">
	import { onMount } from 'svelte';
	import { authClient } from '#lib/auth.js';
	import * as Avatar from '#components/ui/avatar/index.js';
	import Button from '#components/ui/button/button.svelte';
	import LogoutButton from '#components/auth/logout-button.svelte';
	import CourseGrid from '#components/app/courses/course.svelte';
	import Assignment from '#components/app/assignments/assignment.svelte';
	import StatusPie from '#components/app/assignments/status-pie.svelte';
	import GradesBar from '#components/app/assignments/grades-bar.svelte';
	import { listCourses } from '#lib/api/courses/index.js';
	import type { Course } from '#lib/types/courses.js';

	const session = authClient.useSession();

	let courses = $state.raw<Course[] | null>(null);
	let coursesError = $state<string | null>(null);

	async function loadCourses() {
		coursesError = null;
		try {
			courses = await listCourses();
		} catch (e) {
			coursesError = e instanceof Error ? e.message : 'Gagal memuat mata kuliah';
		}
	}

	function onCourseSaved(course: Course) {
		const list = courses ?? [];
		courses = list.some((c) => c.id === course.id)
			? list.map((c) => (c.id === course.id ? course : c))
			: [...list, course];
	}

	function onCourseDeleted(id: string) {
		courses = courses?.filter((c) => c.id !== id) ?? [];
	}

	onMount(() => {
		void loadCourses();
	});
</script>

<main class="mx-auto w-full px-4 md:px-8 2xl:px-11">
	<header>
		Halo, {$session.data?.user.name}!
	</header>

	<div class="mt-12 grid w-full grid-cols-[1fr_auto] rounded-md border border-border p-4">
		<div class="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
			<Avatar.Root size="lg">
				<Avatar.Image src={$session.data?.user.image} alt={$session.data?.user.name} />
				<Avatar.Fallback>{$session.data?.user.name.charAt(0) ?? '?'}</Avatar.Fallback>
			</Avatar.Root>
			<span>S2 Budidaya Sawit</span>
		</div>
		<div class="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
			<Button href="/profile">Profile</Button>
			<LogoutButton />
		</div>
	</div>

	<CourseGrid
		{courses}
		error={coursesError}
		onreload={loadCourses}
		onsaved={onCourseSaved}
		ondeleted={onCourseDeleted}
	/>
	<GradesBar />

	<div class="mt-4 flex flex-col gap-6 lg:flex-row lg:items-start">
		<div class="w-full lg:w-105 lg:shrink-0">
			<StatusPie />
		</div>
		<div class="min-w-0 flex-1">
			<Assignment {courses} />
		</div>
	</div>
</main>
