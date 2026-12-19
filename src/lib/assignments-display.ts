import type { AssignmentStatus } from '#lib/types/assignments.js';

export const statusColors: Record<AssignmentStatus, string> = {
	todo: 'var(--course-cover-gray)',
	in_progress: 'var(--course-cover-blue)',
	done: 'var(--course-cover-green)'
};

export function label(value: string) {
	return value.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}
