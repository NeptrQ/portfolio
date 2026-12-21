import type { CapabilityItem } from '#lib/types/portfolio.ts';

export const CAPABILITIES: CapabilityItem[] = [
	{
		id: 'web-ui',
		visual: 'web-ui',
		accent: '#0EA5E9',
		tiltClass: 'lg:-rotate-2 lg:translate-y-1',
		title: {
			en: 'Full-Stack Web Apps',
			ja: 'フルスタック Web アプリ開発',
			km: 'អភិវឌ្ឍន៍ Web Full-Stack'
		},
		subtitle: {
			en: 'React • Next.js • Tailwind CSS',
			ja: 'React・Next.js・Tailwind CSS',
			km: 'React • Next.js • Tailwind CSS'
		},
		detail: {
			en: 'Interactive dashboards, journals, and community web platforms built from UI to deployment.',
			ja: 'ダッシュボードやコミュニティ向け Web サイトなど、実用的なアプリを一貫して構築します。',
			km: 'បង្កើតគេហទំព័រ និងផ្ទាំងវិភាគទិន្នន័យរហ័ស មានភាពងាយស្រួលប្រើប្រាស់គ្រប់អេក្រង់។'
		}
	},
	{
		id: 'db-security',
		visual: 'db-security',
		accent: '#10B981',
		tiltClass: 'lg:-rotate-1 lg:-translate-y-1',
		title: {
			en: 'Database & Auth',
			ja: 'DB 設計 ＆ セキュリティ',
			km: 'Database & សុវត្ថិភាព'
		},
		subtitle: {
			en: 'PostgreSQL RLS • Supabase • Auth',
			ja: 'PostgreSQL RLS・Supabase・認証',
			km: 'PostgreSQL RLS • Supabase • Auth'
		},
		detail: {
			en: 'User authentication, photo storage, and Row-Level Security enforced at the database layer.',
			ja: 'ユーザー認証や画像ストレージ、RLS によるデータベース層の権限管理を実装します。',
			km: 'រៀបចំ User Auth, Storage និងសុវត្ថិភាពទិន្នន័យនៅកម្រិត PostgreSQL RLS។'
		}
	},
	{
		id: 'interactive-web',
		visual: 'interactive-web',
		accent: '#8B5CF6',
		tiltClass: 'lg:rotate-1 lg:-translate-y-1',
		title: {
			en: 'Interactive Frontend UI',
			ja: 'インタラクティブ UI 実装',
			km: 'ចំណុចប្រទាក់ Frontend'
		},
		subtitle: {
			en: 'HTML5 • CSS3 • JavaScript',
			ja: 'HTML5・CSS3・JavaScript',
			km: 'HTML5 • CSS3 • JavaScript'
		},
		detail: {
			en: 'Clean multi-page layouts, dynamic search/filtering, and responsive styling across devices.',
			ja: 'リアルタイム検索・絞り込み機能や、PC・スマホ両対応の見やすい画面を実装します。',
			km: 'រៀបចំទំព័រ Web ច្បាស់លាស់ មុខងារចម្រោះទិន្នន័យ និង Responsive គ្រប់ទំហំអេក្រង់។'
		}
	},
	{
		id: 'multilingual',
		visual: 'multilingual',
		accent: '#EA580C',
		tiltClass: 'lg:rotate-2 lg:translate-y-1',
		title: {
			en: 'Multilingual Web Design',
			ja: '多言語対応 Web 設計',
			km: 'គេហទំព័រច្រើនភាសា'
		},
		subtitle: {
			en: 'English • 日本語 • ខ្មែរ',
			ja: '英語・日本語・クメール語',
			km: 'អង់គ្លេស • ជប៉ុន • ខ្មែរ'
		},
		detail: {
			en: 'Websites built for international users with clean typography and instant language switching.',
			ja: '英語・日本語・クメール語を切り替えられる、国際的なユーザー向けの UI を設計します。',
			km: 'រចនាគេហទំព័រដែលអាចប្តូរភាសាបានភ្លាមៗ និងអក្សរច្បាស់លាស់គ្រប់ភាសា។'
		}
	}
];
