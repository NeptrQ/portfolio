<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import { COPY } from '#lib/data/translations.ts';
	import { PROJECTS } from '#lib/data/projects.ts';
	import { SKILLS } from '#lib/data/skills.ts';
	import type { Language, ProjectCategory, SkillItem } from '#lib/types/portfolio.ts';

	let lang = $state<Language>('ja');
	let activeCategory = $state<ProjectCategory>('all');
	let selectedSkill = $state<SkillItem>(SKILLS[0]);

	const t = $derived(COPY[lang]);

	const filteredProjects = $derived(
		activeCategory === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)
	);

	const filterOrder: ProjectCategory[] = ['all', 'fullstack', 'cloud', 'security'];

	function setLanguage(next: Language) {
		lang = next;
		if (typeof document !== 'undefined') {
			document.documentElement.lang = next;
		}
	}
</script>

<svelte:head>
	<title>{t.hero.name} — Portfolio</title>
</svelte:head>

<div id="top" class="min-h-screen bg-[#F8F6F1] text-[#171614]">
	<Navbar {lang} copy={t.nav} onChangeLang={setLanguage} />

	<!-- HERO: Bold editorial typography + portrait card placeholder (adapted from video) -->
	<section id="about" class="relative overflow-hidden px-4 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28">
		<!-- Giant subtle background name -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 top-24 flex justify-center overflow-hidden select-none"
		>
			<p
				class="text-center text-[15vw] leading-none font-black tracking-tighter whitespace-nowrap text-[#171614]/[0.05] uppercase sm:text-[13vw]"
			>
				{t.hero.name}
			</p>
		</div>

		<div class="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-12">
			<div class="space-y-5 md:col-span-7">
				<span
					class="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-800"
				>
					<span class="h-2 w-2 rounded-full bg-amber-600"></span>
					{t.hero.badge}
				</span>

				<p class="text-sm font-semibold tracking-wide text-stone-600">
					{t.hero.greeting}
				</p>

				<h1 class="text-4xl leading-[1.12] font-black tracking-tight text-[#171614] sm:text-6xl">
					{t.hero.name}
				</h1>

				<p class="text-lg font-semibold text-amber-700 sm:text-xl">
					{t.hero.role}
				</p>

				<p class="max-w-xl text-sm leading-relaxed text-stone-700 sm:text-base">
					{t.hero.bio}
				</p>

				<div class="flex flex-wrap gap-3 pt-2">
					<a
						href="#projects"
						class="rounded-full bg-[#171614] px-6 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-amber-600"
					>
						{t.hero.ctaProjects}
					</a>
					<a
						href="https://github.com/NeptrQ"
						target="_blank"
						rel="noreferrer"
						class="rounded-full border border-stone-300 bg-white px-6 py-3 text-xs font-bold tracking-wide text-[#171614] transition hover:border-[#171614]"
					>
						{t.hero.ctaGithub} ↗
					</a>
				</div>
			</div>

			<!-- Portrait placeholder + floating engineering pills -->
			<div class="relative mx-auto w-full max-w-xs md:col-span-5">
				<div
					class="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-100 to-stone-200/80 p-6 text-center shadow-2xl"
				>
					<div
						class="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#171614] text-2xl font-black tracking-widest text-amber-400 shadow-lg"
					>
						SV
					</div>
					<p class="text-sm font-bold text-[#171614]">{t.hero.university}</p>
					<p class="mt-1 text-xs text-stone-500">{t.hero.photoHint}</p>
				</div>

				<!-- Floating skill badges around portrait -->
				<div
					class="animate-float-slow absolute -top-3 -left-3 rounded-2xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold shadow-lg"
				>
					TypeScript &amp; SvelteKit
				</div>
				<div
					class="animate-float-slow absolute -right-3 bottom-8 rounded-2xl border border-stone-800 bg-[#171614] px-3.5 py-2 text-xs font-bold text-amber-400 shadow-lg"
					style="animation-delay: 1.5s;"
				>
					Kubernetes &amp; RLS
				</div>
			</div>
		</div>
	</section>

	<!-- FLOATING SELECTED WORKS ("Visual Archive" style from video) -->
	<section
		id="archive"
		class="relative overflow-hidden border-t border-stone-200/80 py-20 sm:py-28"
	>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
		>
			<span class="text-center text-[13vw] leading-none font-black text-[#171614]/[0.04]">
				{t.archive.watermark}
			</span>
		</div>

		<div class="relative mx-auto max-w-5xl px-4 sm:px-8">
			<div class="mb-12 text-center">
				<p class="text-xs font-bold tracking-widest text-amber-700 uppercase">
					{t.archive.eyebrow}
				</p>
				<h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
					{t.archive.heading}
				</h2>
			</div>

			<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each PROJECTS as project, index (project.id)}
					<div
						class="group relative flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-md transition duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-xl {index %
							2 ===
						0
							? 'sm:-rotate-1'
							: 'sm:rotate-1'}"
					>
						<div>
							<div class="mb-3 flex items-center justify-between">
								<span class="h-3 w-3 rounded-full" style="background-color: {project.accent};"
								></span>
								<span class="font-mono text-[11px] font-semibold text-stone-400">
									{project.year}
								</span>
							</div>
							<h3 class="text-base leading-snug font-bold text-[#171614]">
								{project.title[lang]}
							</h3>
							<p class="mt-1.5 text-xs leading-relaxed text-stone-600">
								{project.subtitle[lang]}
							</p>
						</div>

						<div
							class="mt-5 flex items-center gap-3 border-t border-stone-100 pt-3 text-xs font-bold"
						>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a
								href={project.repoUrl}
								target="_blank"
								rel="external noreferrer"
								class="text-stone-700 transition hover:text-amber-700"
							>
								{t.archive.viewRepo} ↗
							</a>
							{#if project.liveUrl}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a
									href={project.liveUrl}
									target="_blank"
									rel="external noreferrer"
									class="text-amber-700 transition hover:underline"
								>
									{t.archive.viewLive} ↗
								</a>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- DARK SECTION: "My Technical Toolkit" (high-contrast section from video) -->
	<section id="toolkit" class="bg-[#141311] px-4 py-20 text-white sm:px-8 sm:py-28">
		<div class="mx-auto max-w-5xl">
			<div class="mb-12 max-w-2xl">
				<p class="text-xs font-bold tracking-widest text-amber-400 uppercase">
					{t.toolkit.eyebrow}
				</p>
				<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
					{t.toolkit.heading}
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
					{t.toolkit.subheading}
				</p>
			</div>

			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each SKILLS as skill (skill.id)}
					<button
						type="button"
						onclick={() => (selectedSkill = skill)}
						class="cursor-pointer rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-1 {selectedSkill.id ===
						skill.id
							? 'border-amber-400 bg-white/10 shadow-lg'
							: 'border-white/10 bg-white/[0.04] hover:border-white/25'}"
					>
						<div class="mb-4 flex items-center justify-between">
							<span
								class="inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black text-[#141311]"
								style="background-color: {skill.accent};"
							>
								{skill.shortCode}
							</span>
							<span class="text-[11px] font-medium text-stone-400">
								{skill.level[lang]}
							</span>
						</div>
						<h3 class="text-base font-bold text-white">{skill.name}</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-stone-300">
							{skill.description[lang]}
						</p>
					</button>
				{/each}
			</div>
		</div>
	</section>

	<!-- FILTERABLE PROJECT DEEP DIVE ("Beyond the Code" from video) -->
	<section id="projects" class="px-4 py-20 sm:px-8 sm:py-28">
		<div class="mx-auto max-w-5xl">
			<div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
				<div>
					<p class="text-xs font-bold tracking-widest text-amber-700 uppercase">
						{t.showcase.eyebrow}
					</p>
					<h2 class="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
						{t.showcase.heading}
					</h2>
				</div>

				<!-- Category filter pills -->
				<div class="flex flex-wrap gap-2">
					{#each filterOrder as cat (cat)}
						<button
							type="button"
							onclick={() => (activeCategory = cat)}
							class="cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition {activeCategory ===
							cat
								? 'border-[#171614] bg-[#171614] text-white'
								: 'border-stone-300 bg-white text-stone-700 hover:border-stone-500'}"
						>
							{t.showcase.filters[cat]}
						</button>
					{/each}
				</div>
			</div>

			<div class="mt-10 grid gap-6 md:grid-cols-2">
				{#each filteredProjects as project (project.id)}
					<article
						class="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-8"
					>
						<div>
							<div class="mb-4 flex items-center justify-between">
								<span
									class="rounded-full px-3 py-1 text-[11px] font-bold text-white"
									style="background-color: {project.accent};"
								>
									{project.year}
								</span>
								<span class="text-xs font-medium text-stone-500">
									{project.subtitle[lang]}
								</span>
							</div>

							<h3 class="text-xl font-extrabold text-[#171614] sm:text-2xl">
								{project.title[lang]}
							</h3>

							<p class="mt-3 text-sm leading-relaxed text-stone-700">
								{project.summary[lang]}
							</p>

							<div class="mt-4 rounded-2xl border border-stone-200/80 bg-[#F8F6F1] p-4">
								<p class="text-[11px] font-bold tracking-wider text-amber-800 uppercase">
									{t.showcase.impactLabel}
								</p>
								<p class="mt-1 text-xs leading-relaxed text-stone-700">
									{project.impact[lang]}
								</p>
							</div>
						</div>

						<div class="mt-6">
							<div class="mb-5 flex flex-wrap gap-1.5">
								{#each project.tech as techItem (techItem)}
									<span
										class="rounded-md bg-stone-100 px-2.5 py-1 font-mono text-[11px] font-medium text-stone-700"
									>
										{techItem}
									</span>
								{/each}
							</div>

							<div class="flex flex-wrap gap-3">
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a
									href={project.repoUrl}
									target="_blank"
									rel="external noreferrer"
									class="rounded-full border border-stone-300 px-4 py-2 text-xs font-bold text-[#171614] transition hover:border-[#171614]"
								>
									{t.showcase.codeBtn} ↗
								</a>
								{#if project.liveUrl}
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a
										href={project.liveUrl}
										target="_blank"
										rel="external noreferrer"
										class="rounded-full bg-[#171614] px-4 py-2 text-xs font-bold text-white transition hover:bg-amber-600"
									>
										{t.showcase.liveBtn} ↗
									</a>
								{/if}
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- WHY WORK WITH ME & CONTACT (Tailored for Japanese Company President) -->
	<section id="contact" class="border-t border-stone-200 bg-white px-4 py-20 sm:px-8 sm:py-24">
		<div class="mx-auto max-w-5xl">
			<div class="max-w-2xl">
				<p class="text-xs font-bold tracking-widest text-amber-700 uppercase">
					{t.promise.eyebrow}
				</p>
				<h2 class="mt-2 text-2xl font-black tracking-tight sm:text-4xl">
					{t.promise.heading}
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
					{t.promise.lead}
				</p>
			</div>

			<div class="mt-10 grid gap-6 md:grid-cols-3">
				{#each t.promise.pillars as pillar (pillar.title)}
					<div class="rounded-2xl border border-stone-200 bg-[#F8F6F1] p-6">
						<h3 class="text-base font-bold text-[#171614]">{pillar.title}</h3>
						<p class="mt-2 text-xs leading-relaxed text-stone-700 sm:text-sm">
							{pillar.body}
						</p>
					</div>
				{/each}
			</div>

			<div
				class="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#171614] p-8 text-white sm:flex-row sm:items-center"
			>
				<div>
					<h3 class="text-xl font-bold">{t.promise.contactTitle}</h3>
					<p class="mt-1 text-xs text-stone-300 sm:text-sm">{t.promise.contactNote}</p>
				</div>
				<div class="flex flex-wrap gap-3">
					<a
						href="mailto:vanuth12092005@gmail.com"
						class="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-[#171614] transition hover:bg-amber-400"
					>
						vanuth12092005@gmail.com
					</a>
					<a
						href="https://github.com/NeptrQ"
						target="_blank"
						rel="noreferrer"
						class="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition hover:border-white"
					>
						GitHub (@NeptrQ) ↗
					</a>
				</div>
			</div>
		</div>
	</section>

	<footer class="border-t border-stone-200 px-4 py-8 text-center text-xs text-stone-500">
		{t.footer}
	</footer>
</div>
