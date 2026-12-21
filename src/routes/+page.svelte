<script lang="ts">
	import { onMount } from 'svelte';
	import ContactModal from '#lib/components/ContactModal.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import ProjectModal from '#lib/components/ProjectModal.svelte';
	import { CAPABILITIES } from '#lib/data/capabilities.ts';
	import { PROJECTS } from '#lib/data/projects.ts';
	import { SKILLS } from '#lib/data/skills.ts';
	import { COPY } from '#lib/data/translations.ts';
	import type { Language, ProjectCategory, ProjectItem, SkillItem } from '#lib/types/portfolio.ts';

	let lang = $state<Language>('en');
	let activeCategory = $state<ProjectCategory>('all');
	let selectedSkill = $state<SkillItem>(SKILLS[0]);
	let activeProject = $state<ProjectItem | null>(null);
	let contactOpen = $state(false);

	const t = $derived(COPY[lang]);

	const filteredProjects = $derived(
		activeCategory === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)
	);

	const marqueeProjects = $derived([...PROJECTS, ...PROJECTS]);

	const filterOrder: ProjectCategory[] = ['all', 'fullstack', 'frontend'];

	function setLanguage(next: Language) {
		lang = next;
		if (typeof document !== 'undefined') {
			document.documentElement.lang = next;
		}
		if (typeof window !== 'undefined') {
			window.localStorage.setItem('portfolio_lang', next);
		}
	}

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		const urlLang = params.get('lang');
		const saved = window.localStorage.getItem('portfolio_lang');
		const candidate = urlLang ?? saved;
		if (candidate === 'en' || candidate === 'ja' || candidate === 'km') {
			setLanguage(candidate);
		}
	});
</script>

<svelte:head>
	<title>{t.hero.displayName} — Portfolio</title>
</svelte:head>

<div id="top" class="min-h-screen bg-[#F6F3EC] text-[#151412]">
	<Navbar {lang} copy={t.nav} onChangeLang={setLanguage} />

	<!-- 1. HERO: Giant background name + clean portrait placeholder frame + floating accents -->
	<section
		class="bg-editorial-grid relative flex min-h-[90vh] flex-col justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-8"
	>
		<!-- Giant edge-to-edge background watermark -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 top-[36%] -translate-y-1/2 overflow-hidden select-none"
		>
			<p
				class="text-center text-[22vw] leading-[0.82] font-black tracking-tighter whitespace-nowrap text-[#151412]/[0.075] uppercase sm:text-[18vw]"
			>
				{t.hero.nameWatermark}
			</p>
		</div>

		<div class="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
			<span
				class="mb-6 inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/90 px-4 py-1.5 text-xs font-bold text-stone-700 shadow-sm backdrop-blur-sm"
			>
				<span class="h-2 w-2 rounded-full bg-[#D9531E]"></span>
				{t.hero.eyebrow}
			</span>

			<!-- Centerpiece Editorial Portrait Frame (ready for your photo) -->
			<div class="relative mx-auto my-2 w-64 sm:w-72">
				<!-- Floating decorative geometric accent -->
				<svg
					aria-hidden="true"
					viewBox="0 0 64 64"
					class="animate-float-reverse absolute -top-6 -right-8 z-10 h-14 w-14 text-[#D9531E]/75 drop-shadow-sm sm:-right-14"
				>
					<polygon points="32,4 60,32 32,60 4,32" fill="currentColor" opacity="0.16" />
					<polygon
						points="32,12 52,32 32,52 12,32"
						fill="none"
						stroke="currentColor"
						stroke-width="2.5"
					/>
					<circle cx="32" cy="32" r="4" fill="currentColor" />
				</svg>

				<div
					class="animate-float-gentle absolute -top-4 -left-4 z-20 rounded-2xl border border-stone-200 bg-white px-3.5 py-2 text-[11px] font-extrabold text-[#151412] shadow-xl sm:-left-20"
				>
					{t.hero.floatLeft}
				</div>
				<div
					class="animate-float-reverse absolute top-14 -right-4 z-20 rounded-2xl border border-amber-500/40 bg-amber-400 px-3.5 py-2 text-[11px] font-black text-[#151412] shadow-xl sm:-right-24"
				>
					{t.hero.floatRight}
				</div>
				<div
					class="animate-float-gentle absolute -bottom-3 -left-3 z-20 rounded-2xl border border-stone-700 bg-[#151412] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-xl sm:-left-20"
					style="animation-delay: 1.4s;"
				>
					{t.hero.floatBottom}
				</div>

				<!-- Clean Editorial Portrait -->
				<div
					class="relative overflow-hidden rounded-t-[10rem] rounded-b-[2rem] border-4 border-white bg-[#1B2531] shadow-[0_24px_60px_rgba(21,20,18,0.22)]"
				>
					<img
						src="/images/vanuth-portrait.jpg"
						alt={t.hero.displayName}
						class="h-80 w-full object-cover object-top sm:h-96"
					/>
				</div>
			</div>

			<p class="mt-7 text-xs font-extrabold tracking-widest text-[#D9531E] uppercase">
				{t.hero.japaneseName}
			</p>
			<h1 class="mt-1 text-3xl font-black tracking-tight text-[#151412] sm:text-5xl">
				{t.hero.displayName}
			</h1>
			<p class="mt-2 text-xs font-extrabold tracking-wide text-stone-600 uppercase sm:text-sm">
				{t.hero.role}
			</p>

			<p class="mt-4 max-w-2xl text-sm leading-relaxed text-stone-700 sm:text-base">
				{t.hero.statement}
			</p>

			<div class="mt-7 flex flex-wrap justify-center gap-3">
				<a
					href="#about-details"
					class="inline-flex items-center gap-1.5 rounded-full bg-[#151412] px-7 py-3 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#D9531E]"
				>
					<span>{t.hero.moreAboutBtn}</span>
					<span aria-hidden="true">›</span>
				</a>
				<a
					href="#projects"
					class="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-7 py-3 text-xs font-bold text-[#151412] shadow-sm transition hover:-translate-y-0.5 hover:border-[#151412]"
				>
					<span>{t.hero.projectsBtn}</span>
					<span aria-hidden="true">↓</span>
				</a>
			</div>
		</div>
	</section>

	<!-- 2. WHAT I CAN HELP YOU WITH: 4 fanned cards with REAL UI / Code visuals -->
	<section id="capabilities" class="border-t border-stone-200/80 px-4 py-20 sm:px-8 sm:py-28">
		<div class="mx-auto max-w-6xl">
			<div class="mx-auto max-w-2xl text-center">
				<h2 class="text-3xl font-black tracking-tight text-[#151412] sm:text-5xl">
					{t.capabilities.heading}
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
					{t.capabilities.subheading}
				</p>
			</div>

			<div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
				{#each CAPABILITIES as cap (cap.id)}
					<div
						class="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#151412] p-5 text-white shadow-2xl transition duration-300 hover:z-10 hover:-translate-y-2 hover:rotate-0 {cap.tiltClass}"
					>
						<div
							class="mb-5 h-36 overflow-hidden rounded-2xl border border-white/10 bg-[#1E1C19] p-3"
						>
							{#if cap.visual === 'web-ui'}
								<div class="flex items-center gap-1.5 pb-2">
									<span class="h-2 w-2 rounded-full bg-rose-400"></span>
									<span class="h-2 w-2 rounded-full bg-amber-400"></span>
									<span class="h-2 w-2 rounded-full bg-emerald-400"></span>
									<span class="ml-2 font-mono text-[9px] text-stone-400">app/dashboard.tsx</span>
								</div>
								<div class="grid grid-cols-2 gap-2">
									<div class="rounded-lg bg-sky-500/15 p-2">
										<div class="h-1.5 w-8 rounded bg-sky-400"></div>
										<div class="mt-2 h-6 rounded bg-sky-400/25"></div>
									</div>
									<div class="rounded-lg bg-white/5 p-2">
										<div class="h-1.5 w-10 rounded bg-stone-400"></div>
										<div class="mt-2 h-2 w-full rounded bg-white/15"></div>
										<div class="mt-1 h-2 w-3/4 rounded bg-white/10"></div>
									</div>
								</div>
								<div
									class="mt-2 flex items-center justify-between rounded-lg bg-white/5 px-2 py-1 text-[9px]"
								>
									<span class="text-sky-300">React &amp; Next.js</span>
									<span class="font-mono text-emerald-300">Responsive</span>
								</div>
							{:else if cap.visual === 'db-security'}
								<div class="flex items-center justify-between pb-2 font-mono text-[9px]">
									<span class="text-emerald-300">CREATE POLICY rls_guard</span>
									<span class="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">SQL</span>
								</div>
								<div class="space-y-1.5 font-mono text-[9px] text-stone-300">
									<div class="rounded-lg bg-black/40 px-2 py-1.5">
										ON <span class="text-amber-300">public.entries</span>
									</div>
									<div class="rounded-lg bg-black/40 px-2 py-1.5">
										USING (<span class="text-emerald-300">auth.uid() = owner</span>)
									</div>
									<div
										class="flex items-center justify-between rounded-lg bg-emerald-500/15 px-2 py-1 text-emerald-300"
									>
										<span>Supabase Auth</span>
										<span>Verified</span>
									</div>
								</div>
							{:else if cap.visual === 'interactive-web'}
								<div class="flex items-center justify-between pb-2 font-mono text-[9px]">
									<span class="text-violet-300">filterSpecies(region, danger)</span>
									<span class="rounded bg-violet-500/20 px-1.5 py-0.5 text-violet-200">JS</span>
								</div>
								<div class="flex flex-wrap gap-1 pb-2 text-[9px]">
									<span class="rounded-full bg-violet-500 px-2 py-0.5 font-bold text-white">
										All
									</span>
									<span class="rounded-full bg-white/10 px-2 py-0.5 text-stone-300">Asia</span>
									<span class="rounded-full bg-white/10 px-2 py-0.5 text-stone-300">Europe</span>
								</div>
								<div class="grid grid-cols-2 gap-1.5 text-[9px]">
									<div class="rounded-lg bg-white/5 p-2 text-stone-200">18+ Cards</div>
									<div class="rounded-lg bg-white/5 p-2 text-violet-300">Live Filter</div>
								</div>
							{:else}
								<div class="flex items-center justify-between pb-2 text-[9px] text-stone-400">
									<span>Language Switcher</span>
									<span class="font-mono text-orange-300">lang: '{lang}'</span>
								</div>
								<div class="flex gap-1 rounded-full bg-black/40 p-1 text-[9px] font-bold">
									<span class="flex-1 rounded-full bg-[#D9531E] py-1 text-center text-white">
										EN
									</span>
									<span class="flex-1 py-1 text-center text-stone-300">日本語</span>
									<span class="flex-1 py-1 text-center text-stone-300">ខ្មែរ</span>
								</div>
								<div class="mt-2.5 space-y-1 text-[10px]">
									<p class="truncate font-semibold text-white">Welcome · ようこそ · សូមស្វាគមន៍</p>
									<p class="text-[9px] text-stone-400">Clean typography across 3 scripts</p>
								</div>
							{/if}
						</div>

						<div>
							<h3 class="text-lg font-extrabold tracking-tight text-white">
								{cap.title[lang]}
							</h3>
							<p class="mt-1 font-mono text-[11px] font-semibold" style="color: {cap.accent};">
								{cap.subtitle[lang]}
							</p>
							<p class="mt-2.5 text-xs leading-relaxed text-stone-300">
								{cap.detail[lang]}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- 3. VISUAL ARCHIVE: Real live website screenshots drifting over giant watermark -->
	<section
		id="archive"
		class="relative overflow-hidden border-t border-stone-200/80 bg-[#EFECE4] py-24 sm:py-32"
	>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-[0.86] font-black tracking-tight text-[#151412]/[0.06] select-none"
		>
			<span class="text-[20vw] sm:text-[15vw]">{t.archive.watermarkTop}</span>
			<span class="text-[20vw] sm:text-[15vw]">{t.archive.watermarkBottom}</span>
		</div>

		<div class="relative mx-auto mb-12 max-w-5xl px-4 text-center sm:px-8">
			<p class="text-xs font-extrabold tracking-widest text-[#D9531E] uppercase">
				{t.archive.eyebrow}
			</p>
			<h2 class="mt-2 text-2xl font-black tracking-tight text-[#151412] sm:text-4xl">
				{t.archive.heading}
			</h2>
			<p class="mt-2 text-xs font-medium text-stone-600">
				{t.archive.inspectHint}
			</p>
		</div>

		<div class="relative overflow-hidden py-6">
			<div class="animate-marquee-track gap-6 px-4">
				{#each marqueeProjects as project, index (`${project.id}-${index}`)}
					<button
						type="button"
						onclick={() => (activeProject = project)}
						class="w-80 shrink-0 cursor-pointer rounded-3xl border border-stone-300/90 bg-white/95 p-3.5 text-left shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:rotate-0 sm:w-96 {index %
							2 ===
						0
							? '-translate-y-2 -rotate-2'
							: 'translate-y-2 rotate-2'}"
					>
						<div class="overflow-hidden rounded-2xl border border-stone-200 bg-[#151412]">
							<img
								src={project.image}
								alt={project.title[lang]}
								class="h-44 w-full object-cover object-top"
							/>
						</div>
						<div class="mt-3.5 px-1">
							<div class="flex items-center justify-between gap-2">
								<span
									class="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
									style="background-color: {project.accent};"
								>
									{project.year}
								</span>
								<span class="truncate font-mono text-[10px] text-stone-500">
									{project.tech.slice(0, 3).join(' · ')}
								</span>
							</div>
							<h3 class="mt-2 line-clamp-1 text-base font-extrabold text-[#151412]">
								{project.title[lang]}
							</h3>
							<p class="mt-0.5 line-clamp-1 text-xs text-stone-600">
								{project.subtitle[lang]}
							</p>
						</div>
					</button>
				{/each}
			</div>
		</div>
	</section>

	<!-- 4. MY TECHNICAL TOOLKIT: Technologies the user actually learned & used -->
	<section id="toolkit" class="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-32">
		<div class="mx-auto max-w-5xl">
			<div class="text-center">
				<p class="text-xs font-extrabold tracking-widest text-[#D9531E] uppercase">
					{t.toolkit.eyebrow}
				</p>
				<h2 class="mt-2 text-4xl leading-none font-black tracking-tight text-[#151412] sm:text-6xl">
					<span class="block">{t.toolkit.headingTop}</span>
					<span class="block text-stone-500">{t.toolkit.headingBottom}</span>
				</h2>
				<p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
					{t.toolkit.subheading}
				</p>
			</div>

			<div class="mt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
				{#each SKILLS as skill (skill.id)}
					<button
						type="button"
						onclick={() => (selectedSkill = skill)}
						class="group flex w-28 cursor-pointer flex-col items-center rounded-3xl border bg-white p-4 shadow-lg transition duration-300 hover:z-10 hover:scale-110 hover:rotate-0 sm:w-32 sm:p-5 {skill.tiltClass} {selectedSkill.id ===
						skill.id
							? 'border-[#151412] ring-4 ring-amber-400/50'
							: 'border-stone-200 hover:border-stone-400'}"
					>
						<span
							class="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-black shadow-md transition group-hover:scale-105 sm:h-16 sm:w-16 sm:text-xl"
							style="background-color: {skill.accent}; color: {skill.textColor};"
						>
							{skill.shortCode}
						</span>
						<span class="mt-3 text-center text-xs font-extrabold text-[#151412]">
							{skill.name}
						</span>
					</button>
				{/each}
			</div>

			<div
				class="mx-auto mt-12 flex max-w-3xl flex-col items-start justify-between gap-4 rounded-3xl border border-stone-300 bg-[#151412] p-6 text-white shadow-2xl sm:flex-row sm:items-center sm:p-7"
			>
				<div class="flex items-start gap-4">
					<span
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-black shadow-lg"
						style="background-color: {selectedSkill.accent}; color: {selectedSkill.textColor};"
					>
						{selectedSkill.shortCode}
					</span>
					<div>
						<div class="flex flex-wrap items-center gap-2">
							<h3 class="text-lg font-black text-white">{selectedSkill.name}</h3>
							<span
								class="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-300"
							>
								{selectedSkill.category[lang]}
							</span>
						</div>
						<p class="mt-1.5 text-xs leading-relaxed text-stone-300 sm:text-sm">
							{selectedSkill.description[lang]}
						</p>
						<p class="mt-2 font-mono text-[11px] text-amber-400">
							{t.toolkit.usedInLabel}
							{selectedSkill.usedIn}
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- 5. BEYOND THE CODE: 3 Main Projects with real screenshots -->
	<section id="projects" class="border-t border-stone-200 bg-white/60 px-4 py-24 sm:px-8 sm:py-32">
		<div class="mx-auto max-w-6xl">
			<div class="text-center">
				<p class="text-xs font-extrabold tracking-widest text-[#D9531E] uppercase">
					{t.showcase.eyebrow}
				</p>
				<h2
					class="text-extrude-display mt-2 text-4xl font-black tracking-tight text-[#151412] sm:text-6xl"
				>
					{t.showcase.heading}
				</h2>

				<div class="mt-8 flex flex-wrap justify-center gap-2.5">
					{#each filterOrder as cat (cat)}
						<button
							type="button"
							onclick={() => (activeCategory = cat)}
							class="cursor-pointer rounded-full border px-5 py-2.5 text-xs font-bold transition {activeCategory ===
							cat
								? 'border-[#D9531E] bg-[#151412] text-amber-300 shadow-[0_0_24px_rgba(217,83,30,0.24)]'
								: 'border-stone-300 bg-white text-stone-700 hover:border-[#151412]'}"
						>
							{t.showcase.filters[cat]}
						</button>
					{/each}
				</div>
			</div>

			<div class="mt-12 grid gap-7 lg:grid-cols-3">
				{#each filteredProjects as project (project.id)}
					<article
						class="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
					>
						<!-- Browser-framed Real Website Screenshot -->
						<div class="border-b border-stone-200 bg-[#151412] p-3">
							<div class="mb-2 flex items-center justify-between px-1">
								<div class="flex items-center gap-1.5">
									<span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
									<span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
									<span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
								</div>
								<span
									class="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
									style="background-color: {project.accent};"
								>
									{project.year}
								</span>
							</div>
							<button
								type="button"
								onclick={() => (activeProject = project)}
								class="block w-full cursor-pointer overflow-hidden rounded-xl"
							>
								<img
									src={project.image}
									alt={project.title[lang]}
									class="h-52 w-full object-cover object-top transition duration-300 hover:scale-105"
								/>
							</button>
						</div>

						<div class="flex flex-1 flex-col justify-between p-6">
							<div>
								<p class="font-mono text-[11px] font-semibold text-stone-500">
									{project.subtitle[lang]}
								</p>
								<h3 class="mt-1.5 text-xl font-black tracking-tight text-[#151412]">
									{project.title[lang]}
								</h3>
								<p class="mt-1 text-xs font-bold text-[#D9531E]">
									{t.showcase.roleLabel}: {project.role[lang]}
								</p>

								<p class="mt-3 text-sm leading-relaxed text-stone-700">
									{project.summary[lang]}
								</p>

								<div class="mt-4 rounded-2xl border border-stone-200 bg-[#F6F3EC] p-3.5">
									<p class="text-[10px] font-extrabold tracking-wider text-amber-800 uppercase">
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
											class="rounded-full bg-stone-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-stone-700"
										>
											{techItem}
										</span>
									{/each}
								</div>

								<div class="flex flex-wrap items-center gap-2">
									<button
										type="button"
										onclick={() => (activeProject = project)}
										class="cursor-pointer rounded-full bg-[#151412] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D9531E]"
									>
										{t.showcase.caseStudyBtn} ›
									</button>
									{#if project.repoUrl}
										<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
										<a
											href={project.repoUrl}
											rel="external noreferrer"
											class="rounded-full border border-stone-300 px-3.5 py-2 text-xs font-bold text-[#151412] transition hover:border-[#151412]"
										>
											{t.showcase.codeBtn} ↗
										</a>
									{/if}
									{#if project.liveUrl}
										<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
										<a
											href={project.liveUrl}
											rel="external noreferrer"
											class="rounded-full border border-amber-500/50 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
										>
											{t.showcase.liveBtn} ↗
										</a>
									{/if}
								</div>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- 6. ABOUT ME & HOW I WORK -->
	<section id="about-details" class="border-t border-stone-200 px-4 py-24 sm:px-8 sm:py-28">
		<div class="mx-auto max-w-6xl">
			<div class="max-w-2xl">
				<p class="text-xs font-extrabold tracking-widest text-[#D9531E] uppercase">
					{t.about.eyebrow}
				</p>
				<h2 class="mt-2 text-3xl font-black tracking-tight text-[#151412] sm:text-5xl">
					{t.about.heading}
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
					{t.about.lead}
				</p>
			</div>

			<div class="mt-10 grid gap-6 md:grid-cols-3">
				{#each t.about.cards as card (card.title)}
					<div class="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
						<span
							class="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900"
						>
							{card.tag}
						</span>
						<h3 class="mt-3 text-lg font-extrabold text-[#151412]">{card.title}</h3>
						<p class="mt-1 text-xs font-semibold text-stone-500">{card.meta}</p>
						<p class="mt-3 text-xs leading-relaxed text-stone-700 sm:text-sm">
							{card.body}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- 7. WARM GRADIENT CTA BANNER ("Great Things Begin Together.") -->
	<section id="contact" class="px-4 pb-16 sm:px-8">
		<div
			class="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#D97706] via-[#EA580C] to-[#C2410C] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20"
		>
			<h2 class="text-3xl font-black tracking-tight sm:text-5xl">
				{t.cta.heading}
			</h2>
			<p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-amber-50 sm:text-base">
				{t.cta.subtitle}
			</p>

			<div class="mt-8 flex flex-wrap justify-center gap-3">
				<button
					type="button"
					onclick={() => (contactOpen = true)}
					class="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-black text-[#151412] shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-50"
				>
					<span>{t.cta.emailLabel}: vanuth12092005@gmail.com</span>
					<span aria-hidden="true">›</span>
				</button>
				<a
					href="https://t.me/+855964407168"
					rel="external noreferrer"
					class="inline-flex items-center gap-2 rounded-full bg-[#151412] px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-stone-800"
				>
					<span>{t.cta.telegramLabel}: +855 96 440 7168</span>
					<span aria-hidden="true">↗</span>
				</a>
				<button
					type="button"
					onclick={() => (contactOpen = true)}
					class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/60 bg-[#7C2D12]/65 px-6 py-3 text-xs font-bold text-white shadow-md backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-[#7C2D12]/85"
				>
					<span>{t.cta.phoneLabel}: 096 440 7168</span>
				</button>
			</div>
		</div>
	</section>

	<!-- 8. CLEAN 3-COLUMN FOOTER -->
	<footer class="border-t border-stone-300/80 bg-[#F6F3EC] px-4 py-12 sm:px-8">
		<div class="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
			<div>
				<div class="flex items-center gap-1.5">
					<span class="text-base font-black tracking-tight text-[#151412]">Vanuth</span>
					<span class="h-1.5 w-1.5 rounded-full bg-[#D9531E]" aria-hidden="true"></span>
				</div>
				<p class="mt-3 max-w-xs text-xs leading-relaxed text-stone-600">
					{t.footer.tagline}
				</p>
			</div>

			<div>
				<p class="text-xs font-extrabold tracking-wider text-amber-800 uppercase">
					{t.footer.quickLinksTitle}
				</p>
				<ul class="mt-3 space-y-2 text-xs font-semibold text-stone-700">
					<li><a href="#top" class="hover:text-[#151412]">{t.nav.home}</a></li>
					<li><a href="#projects" class="hover:text-[#151412]">{t.nav.projects}</a></li>
					<li><a href="#toolkit" class="hover:text-[#151412]">{t.nav.skills}</a></li>
					<li><a href="#about-details" class="hover:text-[#151412]">{t.nav.about}</a></li>
				</ul>
			</div>

			<div>
				<p class="text-xs font-extrabold tracking-wider text-amber-800 uppercase">
					{t.footer.connectTitle}
				</p>
				<ul class="mt-3 space-y-2 text-xs font-semibold text-stone-700">
					<li>
						<button
							type="button"
							onclick={() => (contactOpen = true)}
							class="cursor-pointer hover:text-[#151412]"
						>
							Email (vanuth12092005@gmail.com)
						</button>
					</li>
					<li>
						<a
							href="https://t.me/+855964407168"
							rel="external noreferrer"
							class="hover:text-[#151412]"
						>
							Telegram (096 440 7168) ↗
						</a>
					</li>
					<li>
						<a
							href="https://github.com/NeptrQ"
							rel="external noreferrer"
							class="hover:text-[#151412]"
						>
							GitHub (@NeptrQ) ↗
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mx-auto mt-10 max-w-6xl border-t border-stone-300/70 pt-6 text-center text-xs text-stone-500"
		>
			{t.footer.copyright}
		</div>
	</footer>

	<ProjectModal
		project={activeProject}
		{lang}
		copy={t.showcase}
		onClose={() => (activeProject = null)}
	/>

	<ContactModal open={contactOpen} copy={t.contactModal} onClose={() => (contactOpen = false)} />
</div>
