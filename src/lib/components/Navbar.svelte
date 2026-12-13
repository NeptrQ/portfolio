<script lang="ts">
	import type { Language } from '#lib/types/portfolio.ts';
	import type { CopyBundle } from '#lib/data/translations.ts';

	interface Props {
		lang: Language;
		copy: CopyBundle['nav'];
		onChangeLang: (next: Language) => void;
	}

	let { lang, copy, onChangeLang }: Props = $props();

	const langOptions: { code: Language; label: string }[] = [
		{ code: 'ja', label: '日本語' },
		{ code: 'km', label: 'ខ្មែរ' },
		{ code: 'en', label: 'EN' }
	];
</script>

<header class="fixed top-4 right-0 left-0 z-50 flex justify-center px-3">
	<nav
		aria-label="Primary navigation"
		class="flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 rounded-full border border-white/15 bg-[#171614]/90 px-4 py-2 text-white shadow-xl backdrop-blur-md sm:px-6"
	>
		<a href="#top" class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
			<span
				class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-[11px] font-black text-[#171614]"
			>
				SV
			</span>
			<span class="hidden sm:inline">Srorn Vanuth</span>
		</a>

		<div class="hidden items-center gap-5 text-xs font-medium text-stone-300 md:flex">
			<a href="#about" class="transition hover:text-white">{copy.about}</a>
			<a href="#archive" class="transition hover:text-white">{copy.works}</a>
			<a href="#toolkit" class="transition hover:text-white">{copy.skills}</a>
			<a href="#contact" class="transition hover:text-white">{copy.contact}</a>
		</div>

		<div
			role="group"
			aria-label="Language switcher"
			class="flex items-center gap-1 rounded-full bg-white/10 p-1"
		>
			{#each langOptions as opt (opt.code)}
				<button
					type="button"
					onclick={() => onChangeLang(opt.code)}
					class="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition {lang ===
					opt.code
						? 'bg-amber-500 text-[#171614] shadow-sm'
						: 'text-stone-300 hover:text-white'}"
				>
					{opt.label}
				</button>
			{/each}
		</div>
	</nav>
</header>
