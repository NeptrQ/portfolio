import type { SkillItem } from '#lib/types/portfolio.ts';

export const SKILLS: SkillItem[] = [
	{
		id: 'react',
		name: 'React & Next.js',
		shortCode: 'RX',
		accent: '#0EA5E9',
		textColor: '#FFFFFF',
		usedIn: 'TradeVault · Farming Tools',
		tiltClass: '-rotate-6 -translate-y-2',
		category: {
			en: 'Web Framework',
			ja: 'Web フレームワーク',
			km: 'Web Framework'
		},
		description: {
			en: 'Building full-stack web apps with reusable components, App Router pages, and responsive layouts.',
			ja: 'コンポーネント設計と App Router を用いた実用的なフルスタック Web アプリを構築しています。',
			km: 'បង្កើតកម្មវិធី Web Full-Stack ដោយប្រើ Components, App Router និងការរចនា Responsive។'
		}
	},
	{
		id: 'javascript',
		name: 'JavaScript',
		shortCode: 'JS',
		accent: '#FACC15',
		textColor: '#151412',
		usedIn: 'SpiderWeb · Farming Tools',
		tiltClass: 'rotate-4 translate-y-2',
		category: {
			en: 'Core Web Language',
			ja: 'Web 開発言語',
			km: 'ភាសាសរសេរកូដ Web'
		},
		description: {
			en: 'DOM manipulation, interactive filtering, async API fetching, and client-side state logic.',
			ja: 'DOM 操作、動的フィルタリング、非同期通信、ブラウザ上の状態管理を実装します。',
			km: 'គ្រប់គ្រង DOM, ការចម្រោះទិន្នន័យ, Async API និងតក្កវិជ្ជាលើ Browser។'
		}
	},
	{
		id: 'html-css',
		name: 'HTML5 & CSS3',
		shortCode: 'UI',
		accent: '#EA580C',
		textColor: '#FFFFFF',
		usedIn: 'SpiderWeb · All Web Apps',
		tiltClass: '-rotate-3 translate-y-3',
		category: {
			en: 'Frontend & Styling',
			ja: 'フロントエンド・装飾',
			km: 'Frontend & Styling'
		},
		description: {
			en: 'Semantic HTML, CSS Grid/Flexbox, Tailwind CSS, and mobile-first responsive design.',
			ja: 'セマンティック HTML、Grid/Flexbox、Tailwind CSS によるモバイル対応デザイン。',
			km: 'HTML5, CSS Grid/Flexbox, Tailwind CSS និងការរចនាសម្រាប់ទូរស័ព្ទ។'
		}
	},
	{
		id: 'python',
		name: 'Python',
		shortCode: 'PY',
		accent: '#3776AB',
		textColor: '#FFFFFF',
		usedIn: 'Scripting & Automation',
		tiltClass: 'rotate-6 -translate-y-2',
		category: {
			en: 'Programming & Scripts',
			ja: 'プログラミング・自動化',
			km: 'Programming & Scripts'
		},
		description: {
			en: 'Writing Python scripts for problem-solving, data handling, and workflow automation.',
			ja: '課題解決やデータ処理、作業自動化のための Python スクリプトを作成します。',
			km: 'សរសេរ Python Script សម្រាប់ដោះស្រាយបញ្ហា រៀបចំទិន្នន័យ និងស្វ័យប្រវត្តិកម្ម។'
		}
	},
	{
		id: 'supabase',
		name: 'PostgreSQL / Supabase',
		shortCode: 'DB',
		accent: '#3ECF8E',
		textColor: '#0A251B',
		usedIn: 'TradeVault · Farming Tools',
		tiltClass: '-rotate-5 translate-y-1',
		category: {
			en: 'Database & Auth',
			ja: 'DB 設計・認証',
			km: 'Database & Auth'
		},
		description: {
			en: 'Relational tables, user authentication, file storage, and Row-Level Security (RLS) policies.',
			ja: 'テーブル設計、ユーザー認証、ストレージ管理、RLS による安全なアクセス制御を行います。',
			km: 'រចនាតារាងទិន្នន័យ User Auth, Storage និងសុវត្ថិភាព PostgreSQL RLS។'
		}
	},
	{
		id: 'java',
		name: 'Java',
		shortCode: 'JV',
		accent: '#DC2626',
		textColor: '#FFFFFF',
		usedIn: 'AUPP Data Structures & OOP',
		tiltClass: 'rotate-3 -translate-y-3',
		category: {
			en: 'CS Fundamentals',
			ja: '基礎アルゴリズム・OOP',
			km: 'CS Fundamentals'
		},
		description: {
			en: 'Object-oriented programming, data structures (LinkedList, HashTable, Stacks, Dijkstra).',
			ja: 'オブジェクト指向設計およびデータ構造とアルゴリズム（木構造・ハッシュ・最短経路）を習得。',
			km: 'ការសរសេរកម្មវិធី OOP និង Data Structures (LinkedList, HashTable, Dijkstra)។'
		}
	},
	{
		id: 'nodejs',
		name: 'Node.js & Express',
		shortCode: 'ND',
		accent: '#16A34A',
		textColor: '#FFFFFF',
		usedIn: 'University Backend Labs',
		tiltClass: '-rotate-2 -translate-y-2',
		category: {
			en: 'Backend APIs',
			ja: 'バックエンド API',
			km: 'Backend APIs'
		},
		description: {
			en: 'Building REST APIs, routing, JWT authentication, and MongoDB database connections.',
			ja: 'REST API 構築、ルーティング、JWT 認証、MongoDB 連携のバックエンド開発。',
			km: 'បង្កើត REST API, Routing, ផ្ទៀងផ្ទាត់ JWT និងភ្ជាប់ទៅ MongoDB។'
		}
	},
	{
		id: 'git',
		name: 'Git & GitHub',
		shortCode: 'GT',
		accent: '#151412',
		textColor: '#FFFFFF',
		usedIn: 'All Team & Solo Projects',
		tiltClass: 'rotate-5 translate-y-2',
		category: {
			en: 'Version Control',
			ja: 'バージョン管理',
			km: 'Version Control'
		},
		description: {
			en: 'Branching, Pull Requests, Issue tracking, and collaborating cleanly with teammates.',
			ja: 'ブランチ運用、Issue・Pull Request によるチーム開発とコード管理を行っています。',
			km: 'ប្រើប្រាស់ Branch, Pull Request, Issue និងការសហការកូដជាក្រុម។'
		}
	}
];
