export type Language = 'en' | 'ja' | 'km';

export type LocalizedText = Record<Language, string>;

export type ProjectCategory = 'all' | 'fullstack' | 'frontend';

export interface ProjectItem {
	id: string;
	category: Exclude<ProjectCategory, 'all'>;
	image: string;
	year: string;
	accent: string;
	title: LocalizedText;
	subtitle: LocalizedText;
	role: LocalizedText;
	summary: LocalizedText;
	impact: LocalizedText;
	highlights: Record<Language, string[]>;
	tech: string[];
	repoUrl?: string;
	liveUrl?: string;
}

export interface CapabilityItem {
	id: string;
	visual: 'web-ui' | 'db-security' | 'interactive-web' | 'multilingual';
	accent: string;
	tiltClass: string;
	title: LocalizedText;
	subtitle: LocalizedText;
	detail: LocalizedText;
}

export interface SkillItem {
	id: string;
	name: string;
	shortCode: string;
	accent: string;
	textColor: string;
	category: LocalizedText;
	description: LocalizedText;
	usedIn: string;
	tiltClass: string;
}

export interface CopyBundle {
	nav: {
		home: string;
		about: string;
		projects: string;
		skills: string;
		connect: string;
	};
	hero: {
		eyebrow: string;
		nameWatermark: string;
		displayName: string;
		japaneseName: string;
		role: string;
		statement: string;
		moreAboutBtn: string;
		projectsBtn: string;
		photoPendingLabel: string;
		photoPendingHint: string;
		floatLeft: string;
		floatRight: string;
		floatBottom: string;
	};
	capabilities: {
		heading: string;
		subheading: string;
	};
	archive: {
		watermarkTop: string;
		watermarkBottom: string;
		eyebrow: string;
		heading: string;
		inspectHint: string;
	};
	toolkit: {
		eyebrow: string;
		headingTop: string;
		headingBottom: string;
		subheading: string;
		usedInLabel: string;
	};
	showcase: {
		eyebrow: string;
		heading: string;
		filters: Record<ProjectCategory, string>;
		roleLabel: string;
		impactLabel: string;
		caseStudyBtn: string;
		codeBtn: string;
		liveBtn: string;
		modalClose: string;
		highlightsTitle: string;
	};
	about: {
		eyebrow: string;
		heading: string;
		lead: string;
		cards: {
			tag: string;
			title: string;
			meta: string;
			body: string;
		}[];
	};
	cta: {
		heading: string;
		subtitle: string;
		emailLabel: string;
		telegramLabel: string;
		phoneLabel: string;
	};
	contactModal: {
		title: string;
		subtitle: string;
		subjectLabel: string;
		subjectPlaceholder: string;
		messageLabel: string;
		messagePlaceholder: string;
		sendGmailBtn: string;
		openMailAppBtn: string;
		copyEmailBtn: string;
		copyPhoneBtn: string;
		copiedLabel: string;
		openTelegramBtn: string;
		callNowBtn: string;
		directInfoTitle: string;
		closeBtn: string;
	};
	footer: {
		tagline: string;
		quickLinksTitle: string;
		connectTitle: string;
		copyright: string;
	};
}
