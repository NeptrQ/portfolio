<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve */
	import type { CopyBundle } from '#lib/types/portfolio.ts';

	interface Props {
		open: boolean;
		copy: CopyBundle['contactModal'];
		onClose: () => void;
	}

	let { open, copy, onClose }: Props = $props();

	let subject = $state('');
	let message = $state('');
	let copiedField = $state<'email' | 'phone' | null>(null);

	const EMAIL = 'vanuth12092005@gmail.com';
	const PHONE_DISPLAY = '096 440 7168';
	const PHONE_E164 = '+855964407168';

	const gmailComposeUrl = $derived(
		`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(
			subject || copy.subjectPlaceholder
		)}&body=${encodeURIComponent(message || copy.messagePlaceholder)}`
	);

	const mailtoUrl = $derived(
		`mailto:${EMAIL}?subject=${encodeURIComponent(subject || copy.subjectPlaceholder)}&body=${encodeURIComponent(
			message || copy.messagePlaceholder
		)}`
	);

	async function copyValue(value: string, field: 'email' | 'phone') {
		try {
			await navigator.clipboard.writeText(value);
			copiedField = field;
			setTimeout(() => {
				if (copiedField === field) copiedField = null;
			}, 2000);
		} catch {
			copiedField = null;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		role="dialog"
		aria-modal="true"
		aria-labelledby="contact-modal-title"
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
	>
		<div
			class="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-stone-300 bg-[#F6F3EC] p-6 text-[#151412] shadow-2xl sm:p-8"
		>
			<div class="mb-5 flex items-start justify-between gap-4">
				<div>
					<h3 id="contact-modal-title" class="text-2xl font-black tracking-tight">
						{copy.title}
					</h3>
					<p class="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
						{copy.subtitle}
					</p>
				</div>
				<button
					type="button"
					onclick={onClose}
					class="shrink-0 cursor-pointer rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-bold text-[#151412] transition hover:bg-[#151412] hover:text-white"
				>
					✕ {copy.closeBtn}
				</button>
			</div>

			<!-- Quick Email Composer -->
			<div class="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
				<div>
					<label for="contact-subject" class="block text-xs font-bold text-stone-700">
						{copy.subjectLabel}
					</label>
					<input
						id="contact-subject"
						type="text"
						bind:value={subject}
						placeholder={copy.subjectPlaceholder}
						class="mt-1 w-full rounded-xl border border-stone-300 bg-[#F6F3EC] px-3.5 py-2 text-sm text-[#151412] focus:border-[#D9531E] focus:outline-none"
					/>
				</div>

				<div>
					<label for="contact-message" class="block text-xs font-bold text-stone-700">
						{copy.messageLabel}
					</label>
					<textarea
						id="contact-message"
						rows="3"
						bind:value={message}
						placeholder={copy.messagePlaceholder}
						class="mt-1 w-full rounded-xl border border-stone-300 bg-[#F6F3EC] px-3.5 py-2 text-sm text-[#151412] focus:border-[#D9531E] focus:outline-none"
					></textarea>
				</div>

				<div class="flex flex-wrap gap-2 pt-1">
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a
						href={gmailComposeUrl}
						rel="external noreferrer"
						class="inline-flex items-center gap-1.5 rounded-full bg-[#D9531E] px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-[#C24514]"
					>
						<span>{copy.sendGmailBtn}</span>
						<span aria-hidden="true">↗</span>
					</a>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a
						href={mailtoUrl}
						class="inline-flex items-center gap-1.5 rounded-full bg-[#151412] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-stone-800"
					>
						<span>{copy.openMailAppBtn}</span>
						<span aria-hidden="true">›</span>
					</a>
				</div>
			</div>

			<!-- Direct Contact Details (Email, Phone, Telegram) -->
			<div class="mt-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
				<p class="text-[11px] font-extrabold tracking-wider text-amber-800 uppercase">
					{copy.directInfoTitle}
				</p>

				<div class="mt-3 space-y-2.5 text-xs">
					<div
						class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F3EC] p-3"
					>
						<span class="font-mono font-bold text-[#151412]">{EMAIL}</span>
						<button
							type="button"
							onclick={() => copyValue(EMAIL, 'email')}
							class="cursor-pointer rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-bold text-[#151412] transition hover:border-[#151412]"
						>
							{copiedField === 'email' ? copy.copiedLabel : copy.copyEmailBtn}
						</button>
					</div>

					<div
						class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F3EC] p-3"
					>
						<span class="font-mono font-bold text-[#151412]">{PHONE_DISPLAY} ({PHONE_E164})</span>
						<div class="flex flex-wrap gap-1.5">
							<button
								type="button"
								onclick={() => copyValue(PHONE_DISPLAY, 'phone')}
								class="cursor-pointer rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-bold text-[#151412] transition hover:border-[#151412]"
							>
								{copiedField === 'phone' ? copy.copiedLabel : copy.copyPhoneBtn}
							</button>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a
								href={`tel:${PHONE_E164}`}
								class="rounded-full bg-[#151412] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-stone-800"
							>
								{copy.callNowBtn}
							</a>
						</div>
					</div>

					<div
						class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F3EC] p-3"
					>
						<span class="font-mono font-bold text-[#151412]">Telegram: {PHONE_E164}</span>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a
							href="https://t.me/+855964407168"
							rel="external noreferrer"
							class="rounded-full bg-[#0EA5E9] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-sky-600"
						>
							{copy.openTelegramBtn} ↗
						</a>
					</div>
				</div>
			</div>
		</div>

		<button
			type="button"
			tabindex="-1"
			aria-label={copy.closeBtn}
			onclick={onClose}
			class="absolute inset-0 z-0 cursor-default"
		></button>
	</div>
{/if}
