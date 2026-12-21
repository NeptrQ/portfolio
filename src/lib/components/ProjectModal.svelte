<script lang="ts">
	import type { CopyBundle, Language, ProjectItem } from '#lib/types/portfolio.ts';

	interface Props {
		project: ProjectItem | null;
		lang: Language;
		copy: CopyBundle['showcase'];
		onClose: () => void;
	}

	let { project, lang, copy, onClose }: Props = $props();

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && project) {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if project}
	<div
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-project-title"
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
	>
		<div
			class="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-stone-300 bg-[#F6F3EC] p-6 text-[#151412] shadow-2xl sm:p-8"
		>
			<div class="mb-5 flex items-start justify-between gap-4">
				<div>
					<span
						class="inline-block rounded-full px-3 py-1 text-[11px] font-bold text-white"
						style="background-color: {project.accent};"
					>
						{project.year} · {project.subtitle[lang]}
					</span>
					<h3 id="modal-project-title" class="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
						{project.title[lang]}
					</h3>
					<p class="mt-1 text-xs font-semibold text-stone-600">
						{copy.roleLabel}: {project.role[lang]}
					</p>
				</div>

				<button
					type="button"
					onclick={onClose}
					class="cursor-pointer rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-bold text-[#151412] transition hover:bg-[#151412] hover:text-white"
				>
					✕ {copy.modalClose}
				</button>
			</div>

			<div class="overflow-hidden rounded-2xl border border-stone-300 bg-[#151412] shadow-md">
				<img
					src={project.image}
					alt={project.title[lang]}
					class="h-64 w-full object-cover object-top sm:h-72"
				/>
			</div>

			<p class="mt-5 text-sm leading-relaxed text-stone-700 sm:text-base">
				{project.summary[lang]}
			</p>

			<div class="mt-5 rounded-2xl border border-stone-300/70 bg-white p-4">
				<p class="text-[11px] font-extrabold tracking-wider text-amber-700 uppercase">
					{copy.impactLabel}
				</p>
				<p class="mt-1 text-xs leading-relaxed text-stone-700 sm:text-sm">
					{project.impact[lang]}
				</p>
			</div>

			<div class="mt-5">
				<p class="text-xs font-extrabold tracking-wider text-stone-800 uppercase">
					{copy.highlightsTitle}
				</p>
				<ul class="mt-2 space-y-2">
					{#each project.highlights[lang] as item (item)}
						<li class="flex items-start gap-2 text-xs leading-relaxed text-stone-700 sm:text-sm">
							<span
								class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
								style="background-color: {project.accent};"
							></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>

			<div class="mt-5 flex flex-wrap gap-1.5">
				{#each project.tech as techItem (techItem)}
					<span
						class="rounded-full border border-stone-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-stone-700"
					>
						{techItem}
					</span>
				{/each}
			</div>

			<div class="mt-6 flex flex-wrap gap-3 border-t border-stone-300/70 pt-5">
				{#if project.repoUrl}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a
						href={project.repoUrl}
						rel="external noreferrer"
						class="rounded-full border border-stone-400 bg-white px-5 py-2.5 text-xs font-bold text-[#151412] transition hover:border-[#151412]"
					>
						{copy.codeBtn} ↗
					</a>
				{/if}
				{#if project.liveUrl}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a
						href={project.liveUrl}
						rel="external noreferrer"
						class="rounded-full bg-[#151412] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-600"
					>
						{copy.liveBtn} ↗
					</a>
				{/if}
			</div>
		</div>

		<button
			type="button"
			tabindex="-1"
			aria-label={copy.modalClose}
			onclick={onClose}
			class="absolute inset-0 z-0 cursor-default"
		></button>
	</div>
{/if}
