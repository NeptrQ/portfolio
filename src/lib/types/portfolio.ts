export type Language = 'ja' | 'km' | 'en';

export type LocalizedText = Record<Language, string>;

export type ProjectCategory = 'all' | 'fullstack' | 'cloud' | 'security';

export interface ProjectItem {
	id: string;
	category: Exclude<ProjectCategory, 'all'>;
	year: string;
	accent: string;
	title: LocalizedText;
	subtitle: LocalizedText;
	summary: LocalizedText;
	impact: LocalizedText;
	tech: string[];
	repoUrl: string;
	liveUrl?: string;
}

export interface SkillItem {
	id: string;
	name: string;
	shortCode: string;
	group: 'frontend' | 'backend' | 'cloud' | 'language';
	accent: string;
	level: LocalizedText;
	description: LocalizedText;
}
