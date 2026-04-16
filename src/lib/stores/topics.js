import { writable } from 'svelte/store';

export const topicsStore = writable([
	{
		title: "Algebra Basics",
		desc: "Learn about variables and equations",
		material: 5,
	},
	{
		title: "Linear Equations",
		desc: "Solve linear equations step by step",
		material: 8,
	},
	{
		title: "Trigonometry",
		desc: "Introduction to sin, cos, tan",
		material: 6,
	},
]);