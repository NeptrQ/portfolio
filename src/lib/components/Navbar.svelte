<script lang="ts">
	import type { CopyBundle, Language } from '#lib/types/portfolio.ts';

	interface Props {
		lang: Language;
		copy: CopyBundle['nav'];
		onChangeLang: (next: Language) => void;
	}

	let { lang, copy, onChangeLang }: Props = $props();
	let mobileOpen = $state(false);

	const langOptions: { code: Language; label: string }[] = [
		{ code: 'en', label: 'EN' },
		{ code: 'ja', label: '日本語' },
		{ code: 'km', label: 'ខ្មែរ' }
	];
</script>

<header class="fixed top-4 right-0 left-0 z-50 px-3 sm:px-6">
	<nav
		aria-label="Primary navigation"
		class="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-stone-300/80 bg-white/90 px-4 py-2 text-[#151412] shadow-[0_12px_36px_rgba(21,20,18,0.08)] backdrop-blur-md sm:px-5"
	>
		<!-- Editorial Brand Wordmark -->
		<a
			href="#top"
			class="flex shrink-0 items-center gap-1.5 px-1 text-sm font-black tracking-tight text-[#151412]"
		>
			<span>Vanuth</span>
			<span class="h-1.5 w-1.5 rounded-full bg-[#D9531E]" aria-hidden="true"></span>
		</a>

		<!-- Center Links (Desktop) -->
		<div class="hidden items-center gap-6 text-xs font-semibold text-stone-600 md:flex">
			<a href="#top" class="transition hover:text-[#151412]">{copy.home}</a>
			<a href="#projects" class="transition hover:text-[#151412]">{copy.projects}</a>
			<a href="#toolkit" class="transition hover:text-[#151412]">{copy.skills}</a>
			<a href="#about-details" class="transition hover:text-[#151412]">{copy.about}</a>
		</div>

		<!-- Right: Clean Language Switcher + Standout Orange CTA -->
		<div class="flex items-center gap-2">
			<div
				role="group"
				aria-label="Language switcher"
				class="flex items-center gap-0.5 rounded-full border border-stone-200 bg-[#F3EFE6] p-0.5"
			>
				{#each langOptions as opt (opt.code)}
					<button
						type="button"
						onclick={() => onChangeLang(opt.code)}
						class="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition {lang ===
						opt.code
							? 'bg-[#151412] text-white shadow-sm'
							: 'text-stone-600 hover:text-[#151412]'}"
					>
						{opt.label}
					</button>
				{/each}
			</div>

			<a
				href="#contact"
				class="hidden items-center gap-1.5 rounded-full bg-[#D9531E] px-4 py-2 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(217,83,30,0.32)] transition hover:-translate-y-0.5 hover:bg-[#C24514] sm:inline-flex"
			>
				<span>{copy.connect}</span>
				<span aria-hidden="true">›</span>
			</a>

			<!-- Mobile menu toggle -->
			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-expanded={mobileOpen}
				aria-label="Toggle navigation menu"
				class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-[#F3EFE6] text-xs font-bold text-[#151412] md:hidden"
			>
				{mobileOpen ? '✕' : '☰'}
			</button>
		</div>
	</nav>

	{#if mobileOpen}
		<div
			class="mx-auto mt-2 flex w-full max-w-5xl flex-col gap-1 rounded-3xl border border-stone-300 bg-white/95 p-4 text-sm font-semibold text-stone-700 shadow-2xl backdrop-blur-md md:hidden"
		>
			<a
				href="#top"
				onclick={() => (mobileOpen = false)}
				class="rounded-xl px-3 py-2 hover:bg-stone-100"
			>
				{copy.home}
			</a>
			<a
				href="#projects"
				onclick={() => (mobileOpen = false)}
				class="rounded-xl px-3 py-2 hover:bg-stone-100"
			>
				{copy.projects}
			</a>
			<a
				href="#toolkit"
				onclick={() => (mobileOpen = false)}
				class="rounded-xl px-3 py-2 hover:bg-stone-100"
			>
				{copy.skills}
			</a>
			<a
				href="#about-details"
				onclick={() => (mobileOpen = false)}
				class="rounded-xl px-3 py-2 hover:bg-stone-100"
			>
				{copy.about}
			</a>
			<a
				href="#contact"
				onclick={() => (mobileOpen = false)}
				class="mt-1 rounded-full bg-[#D9531E] px-4 py-2.5 text-center text-xs font-extrabold text-white"
			>
				{copy.connect} ›
			</a>
		</div>
	{/if}
</header>
