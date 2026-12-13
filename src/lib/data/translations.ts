import type { Language, ProjectCategory } from '#lib/types/portfolio.ts';

export interface CopyBundle {
	nav: {
		about: string;
		works: string;
		skills: string;
		contact: string;
	};
	hero: {
		badge: string;
		greeting: string;
		name: string;
		role: string;
		bio: string;
		ctaProjects: string;
		ctaGithub: string;
		photoHint: string;
		university: string;
	};
	archive: {
		watermark: string;
		eyebrow: string;
		heading: string;
		viewRepo: string;
		viewLive: string;
	};
	toolkit: {
		eyebrow: string;
		heading: string;
		subheading: string;
	};
	showcase: {
		eyebrow: string;
		heading: string;
		filters: Record<ProjectCategory, string>;
		impactLabel: string;
		codeBtn: string;
		liveBtn: string;
	};
	promise: {
		eyebrow: string;
		heading: string;
		lead: string;
		pillars: { title: string; body: string }[];
		contactTitle: string;
		contactNote: string;
	};
	footer: string;
}

export const COPY: Record<Language, CopyBundle> = {
	ja: {
		nav: {
			about: '自己紹介',
			works: '制作実績',
			skills: '技術スタック',
			contact: '連絡先'
		},
		hero: {
			badge: '日本の企業向けポートフォリオ・2026年冬',
			greeting: 'はじめまして、スローン・ヴァヌットと申します。',
			name: 'SRORN VANUTH',
			role: 'フルスタック ＆ クラウドエンジニア志望（AUPP ICT専攻）',
			bio: '安全性を重視したデータベース設計（PostgreSQL RLS）から、TypeScript・SvelteKit を用いた高速な UI 開発、Docker・Kubernetes によるマイクロサービス構築まで一貫して手がけています。',
			ctaProjects: 'プロジェクトを見る',
			ctaGithub: 'GitHubを見る',
			photoHint: 'プロフィール写真準備中（static/portrait.jpg）',
			university: 'American University of Phnom Penh (AUPP)'
		},
		archive: {
			watermark: 'Selected Works',
			eyebrow: '厳選プロジェクト',
			heading: '設計から公開までやり切った、実務志向の4作品',
			viewRepo: 'GitHub',
			viewLive: '公開サイト'
		},
		toolkit: {
			eyebrow: '技術スタック',
			heading: 'My Technical Toolkit',
			subheading:
				'型安全なフロントエンド、堅牢なデータベース権限設計、クラウド基盤まで幅広く対応します。'
		},
		showcase: {
			eyebrow: '詳細プロジェクト一覧',
			heading: 'Beyond the Code',
			filters: {
				all: 'すべて',
				fullstack: 'フルスタック・TS',
				cloud: 'クラウド・K8s',
				security: 'DBセキュリティ・文化'
			},
			impactLabel: '工夫・成果',
			codeBtn: 'ソースコード',
			liveBtn: 'ライブデモ'
		},
		promise: {
			eyebrow: '日本の企業様へ',
			heading: '安心して任せられるエンジニアを目指して',
			lead: '見た目だけでなく、「なぜ安全なのか」「どう保守しやすいか」を自分の言葉で説明できる開発を心がけています。',
			pillars: [
				{
					title: '1. データベース起点のセキュリティ',
					body: 'フロントエンドの制御だけに頼らず、PostgreSQL の RLS やサーバー側関数で不正アクセスを防ぎます。'
				},
				{
					title: '2. 丁寧な品質管理とチーム開発',
					body: 'TypeScript の型検査、ESLint・Prettier、GitHub Issue / PR による小さな単位での開発を徹底しています。'
				},
				{
					title: '3. 多言語・異文化への適応力',
					body: 'クメール語・英語に加え、日本語（JLPT）の習得にも力を入れており、日本のチームと円滑に協働する意欲があります。'
				}
			],
			contactTitle: 'お問い合わせ・リンク',
			contactNote: '採用・インターンシップ・面談のご連絡をお待ちしております。'
		},
		footer: '© 2026 Srorn Vanuth — SvelteKit・TypeScript・Cloudflare Workers で構築'
	},
	km: {
		nav: {
			about: 'អំពីខ្ញុំ',
			works: 'ស្នាដៃ',
			skills: 'ជំនាញ',
			contact: 'ទំនាក់ទំនង'
		},
		hero: {
			badge: 'ផតហ្វូលីយ៉ូសម្រាប់ក្រុមហ៊ុនជប៉ុន • ២០២៦',
			greeting: 'សួស្តី ខ្ញុំបាទឈ្មោះ ស្រន វ៉ាន់នុត។',
			name: 'SRORN VANUTH',
			role: 'វិស្វករ Full-Stack និង Cloud (និស្សិត ICT នៅ AUPP)',
			bio: 'ខ្ញុំបង្កើតកម្មវិធី Web ដែលមានសុវត្ថិភាពខ្ពស់ជាមួយ TypeScript, SvelteKit, Next.js, PostgreSQL (RLS) និងប្រព័ន្ធ Microservices លើ Docker និង Kubernetes។',
			ctaProjects: 'មើលគម្រោង',
			ctaGithub: 'បើក GitHub',
			photoHint: 'រូបភាពផ្ទាល់ខ្លួននឹងដាក់បន្ថែមពេលក្រោយ',
			university: 'សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ (AUPP)'
		},
		archive: {
			watermark: 'Selected Works',
			eyebrow: 'ស្នាដៃសំខាន់ៗ',
			heading: 'គម្រោងពិតចំនួន ៤ ដែលបង្ហាញពីសមត្ថភាពជាក់ស្តែង',
			viewRepo: 'GitHub',
			viewLive: 'គេហទំព័រពិត'
		},
		toolkit: {
			eyebrow: 'ឧបករណ៍បច្ចេកវិទ្យា',
			heading: 'My Technical Toolkit',
			subheading: 'បទពិសោធន៍ពី Frontend ទំនើប សុវត្ថិភាព Database រហូតដល់ការដាក់ដំណើរការលើ Cloud។'
		},
		showcase: {
			eyebrow: 'ព័ត៌មានលម្អិតនៃគម្រោង',
			heading: 'Beyond the Code',
			filters: {
				all: 'ទាំងអស់',
				fullstack: 'Full-Stack & TS',
				cloud: 'Cloud & K8s',
				security: 'សុវត្ថិភាព DB'
			},
			impactLabel: 'ចំណុចពិសេស',
			codeBtn: 'មើលកូដ',
			liveBtn: 'សាកល្បងប្រើ'
		},
		promise: {
			eyebrow: 'សម្រាប់ក្រុមហ៊ុនជប៉ុន',
			heading: 'ការអភិវឌ្ឍប្រកបដោយទំនុកចិត្ត និងការទទួលខុសត្រូវ',
			lead: 'ខ្ញុំផ្តោតលើកូដស្អាត សុវត្ថិភាពទិន្នន័យ និងការពន្យល់ច្បាស់លាស់រាល់បច្ចេកទេសដែលខ្ញុំសរសេរ។',
			pillars: [
				{
					title: '១. សុវត្ថិភាពកម្រិត Database',
					body: 'មិនពឹងផ្អែកតែលើ UI ឡើយ—ប្រើ PostgreSQL RLS និងមុខងារ Server-side ដើម្បីការពារទិន្នន័យ។'
				},
				{
					title: '២. គុណភាពកូដ និង Git Workflow',
					body: 'ប្រើ TypeScript តឹងរ៉ឹង ESLint, Prettier និង GitHub Issue / PR ដើម្បីងាយស្រួលធ្វើការជាក្រុម។'
				},
				{
					title: '៣. ទំនាក់ទំនង ៣ ភាសា',
					body: 'ប្រើប្រាស់ភាសាខ្មែរ អង់គ្លេស និងកំពុងសិក្សាភាសាជប៉ុន (JLPT) ដើម្បីសហការជាមួយក្រុមការងារជប៉ុន។'
				}
			],
			contactTitle: 'ទំនាក់ទំនង',
			contactNote: 'រីករាយក្នុងការទទួលឱកាសហាត់ការ និងការងារជាមួយក្រុមហ៊ុនជប៉ុន។'
		},
		footer: '© 2026 Srorn Vanuth — បង្កើតដោយ SvelteKit • TypeScript • Cloudflare Workers'
	},
	en: {
		nav: {
			about: 'About',
			works: 'Projects',
			skills: 'Skills',
			contact: 'Contact'
		},
		hero: {
			badge: 'Portfolio for Japanese Tech Companies • 2026',
			greeting: 'Hello, I am Srorn Vanuth.',
			name: 'SRORN VANUTH',
			role: 'Full-Stack & Cloud Engineer (ICT Student at AUPP)',
			bio: 'I build secure, responsive web applications and distributed backends—combining TypeScript, SvelteKit, Next.js, PostgreSQL Row-Level Security, and Kubernetes microservices.',
			ctaProjects: 'Explore Projects',
			ctaGithub: 'View GitHub',
			photoHint: 'Portrait photo coming soon (static/portrait.jpg)',
			university: 'American University of Phnom Penh (AUPP)'
		},
		archive: {
			watermark: 'Selected Works',
			eyebrow: 'Selected Works',
			heading: 'Four Real-World Systems Built From Idea to Deployment',
			viewRepo: 'GitHub',
			viewLive: 'Live Site'
		},
		toolkit: {
			eyebrow: 'Technical Stack',
			heading: 'My Technical Toolkit',
			subheading:
				'From strict TypeScript interfaces and database security policies to containerized cloud deployments.'
		},
		showcase: {
			eyebrow: 'Project Deep Dive',
			heading: 'Beyond the Code',
			filters: {
				all: 'All',
				fullstack: 'Full-Stack & TS',
				cloud: 'Cloud & K8s',
				security: 'Database Security'
			},
			impactLabel: 'Key Engineering Outcome',
			codeBtn: 'Source Code',
			liveBtn: 'Live Demo'
		},
		promise: {
			eyebrow: 'Why Work With Me',
			heading: 'Built for Reliability, Security, and Clear Communication',
			lead: 'I focus on writing clean code that I can explain line by line—protecting data at the database layer and keeping interfaces fast on any device.',
			pillars: [
				{
					title: '1. Database-First Security',
					body: 'I never trust browser-only checks. I enforce permissions inside PostgreSQL using RLS policies and SECURITY DEFINER functions.'
				},
				{
					title: '2. Clean Tooling & Workflow',
					body: 'I work with strict TypeScript, ESLint, Prettier, and GitHub Issue / PR workflows so teammates can review every change cleanly.'
				},
				{
					title: '3. Trilingual Collaboration',
					body: 'Native Khmer, fluent English, and actively studying Japanese (JLPT track) to collaborate effectively with Japanese teams.'
				}
			],
			contactTitle: 'Get in Touch',
			contactNote:
				'Open to internships and junior software engineering roles in Japan or with Japanese teams.'
		},
		footer: '© 2026 Srorn Vanuth — Built with SvelteKit, TypeScript & Cloudflare Workers'
	}
};
