<script>
	const heading = 'Notifications';
	const message = 'This page is currently under development. Check back soon for updates and important alerts.';
</script>

<section class="min-h-[calc(100vh-3rem)] flex items-center justify-center px-6 py-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
	<div class="max-w-3xl w-full rounded-3xl border border-slate-200 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95 p-10">
		<div class="flex flex-col items-center gap-6 text-center">
			<div class="flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300 shadow-sm">
				<span class="text-4xl">🔔</span>
			</div>
			<h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">{heading}</h1>
			<p class="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">{message}</p>
			<div class="grid gap-4 sm:grid-cols-2 w-full">
				<a href="/dashboard" class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700">Go to Dashboard</a>
				<a href="/help" class="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-transparent px-6 py-3 text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700">Visit Help Center</a>
			</div>
			<div class="mt-4 text-sm text-slate-500 dark:text-slate-400">Stay tuned — notifications will be available soon!</div>
		</div>
	</div>
</section>