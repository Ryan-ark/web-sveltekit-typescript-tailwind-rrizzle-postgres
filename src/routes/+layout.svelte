<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { appConfig } from '$config/app';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{appConfig.name}</title>
	<meta name="description" content={appConfig.description} />
</svelte:head>

<div class="page-shell">
	<header
		class="mb-8 flex flex-col gap-5 rounded-panel border border-line/70 bg-surface/80 px-5 py-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-6"
	>
		<div>
			<a class="font-display text-2xl font-bold text-ink no-underline" href="/"
				>{appConfig.name}</a
			>
			<p class="mt-1 text-sm text-muted">
				Feature-first SvelteKit CRUD starter for local and Vercel deployment.
			</p>
		</div>

		<nav class="flex flex-wrap items-center gap-3 text-sm font-semibold">
			<a
				class="rounded-full border border-line px-4 py-2 no-underline transition hover:border-brand hover:bg-brand-soft/40"
				href="/">Overview</a
			>
			<a
				class="rounded-full border border-line px-4 py-2 no-underline transition hover:border-brand hover:bg-brand-soft/40"
				href="/projects">Projects</a
			>
			<a
				class="rounded-full border border-line px-4 py-2 no-underline transition hover:border-brand hover:bg-brand-soft/40"
				href="/projects/create">New Project</a
			>
		</nav>
	</header>

	<main class="flex-1">
		{@render children()}
	</main>
</div>
