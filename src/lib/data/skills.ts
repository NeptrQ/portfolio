import type { SkillItem } from '#lib/types/portfolio.ts';

export const SKILLS: SkillItem[] = [
	{
		id: 'ts',
		name: 'TypeScript',
		shortCode: 'TS',
		group: 'frontend',
		accent: '#3178C6',
		level: { ja: '実務・開発主力', km: 'ភាសាចម្បង', en: 'Primary Language' },
		description: {
			ja: '厳格な型安全性によりバグを未然に防ぎ、保守性の高いコードを書きます。',
			km: 'សរសេរកូដមាន Type Safety តឹងរ៉ឹង កាត់បន្ថយកំហុស និងងាយស្រួលថែទាំ។',
			en: 'Strict type safety for maintainable, bug-resistant web applications.'
		}
	},
	{
		id: 'sveltekit',
		name: 'SvelteKit / Svelte 5',
		shortCode: 'SK',
		group: 'frontend',
		accent: '#FF3E00',
		level: { ja: 'フロントエンド', km: 'Frontend', en: 'Frontend Framework' },
		description: {
			ja: '軽量で高速な UI と Runes を用いたモダンな状態管理を実装します。',
			km: 'បង្កើតគេហទំព័រលឿន និងស្រាលដោយប្រើ Svelte 5 Runes។',
			en: 'Fast, lightweight interfaces built with Svelte 5 runes and SSR.'
		}
	},
	{
		id: 'nextjs',
		name: 'Next.js / React',
		shortCode: 'NX',
		group: 'frontend',
		accent: '#E2E8F0',
		level: { ja: 'フルスタック', km: 'Full-Stack', en: 'Full-Stack Web' },
		description: {
			ja: 'App Router とサーバーコンポーネントを用いた実用的な Web アプリを構築。',
			km: 'បង្កើតកម្មវិធី Web ពេញលេញជាមួយ App Router និង React។',
			en: 'Production web apps using App Router, SSR, and clean React state.'
		}
	},
	{
		id: 'supabase',
		name: 'Supabase / PostgreSQL',
		shortCode: 'PG',
		group: 'backend',
		accent: '#3ECF8E',
		level: { ja: 'DB設計・認証・RLS', km: 'មូលដ្ឋានទិន្នន័យ & RLS', en: 'Database & Security' },
		description: {
			ja: '行レベルセキュリティ（RLS）と RPC 関数でデータ保護を徹底します。',
			km: 'ការពារទិន្នន័យកម្រិត Database ដោយប្រើ RLS Policies និង RPC។',
			en: 'Row-Level Security policies, auth flows, and Postgres RPC gates.'
		}
	},
	{
		id: 'k8s',
		name: 'Docker / Kubernetes',
		shortCode: 'K8s',
		group: 'cloud',
		accent: '#326CE5',
		level: { ja: 'マイクロサービス', km: 'Cloud & Containers', en: 'Microservices' },
		description: {
			ja: 'コンテナ化、API Gateway、NGINX Ingress による分散システムを構築。',
			km: 'រៀបចំ Microservices ដោយប្រើ Docker, Kubernetes និង NGINX Ingress។',
			en: 'Containerized Node.js microservices, Pod orchestration, and Ingress routing.'
		}
	},
	{
		id: 'cloudflare',
		name: 'Cloudflare Workers',
		shortCode: 'CF',
		group: 'cloud',
		accent: '#F38020',
		level: { ja: 'エッジデプロイ', km: 'Edge Deploy', en: 'Edge Deployment' },
		description: {
			ja: 'エッジ環境への高速デプロイと低遅延な Web 配信を行います。',
			km: 'ដាក់ដំណើរការគេហទំព័រលើ Cloudflare Workers ឱ្យលឿនទូទាំងពិភពលោក។',
			en: 'Fast global edge deployment with SvelteKit Cloudflare adapter.'
		}
	},
	{
		id: 'quality',
		name: 'ESLint / Prettier / Git PR',
		shortCode: 'PR',
		group: 'cloud',
		accent: '#A855F7',
		level: { ja: '品質管理・チーム開発', km: 'គុណភាពកូដ & Git', en: 'Workflow & Quality' },
		description: {
			ja: 'Issue・PR ベースの運用と自動 Lint/Format による安定した開発。',
			km: 'គ្រប់គ្រងកូដតាម GitHub Issue/PR និងត្រួតពិនិត្យដោយ ESLint/Prettier។',
			en: 'Issue/PR-driven development with strict ESLint and Prettier checks.'
		}
	},
	{
		id: 'languages',
		name: 'JP / EN / KH',
		shortCode: '3L',
		group: 'language',
		accent: '#F59E0B',
		level: { ja: '多言語コミュニケーション', km: '៣ ភាសា', en: 'Trilingual Builder' },
		description: {
			ja: 'クメール語（母語）・英語（流暢）・日本語（学習中・JLPT準備中）。',
			km: 'ភាសាខ្មែរ (កំណើត), អង់គ្លេស (ស្ទាត់ជំនាញ), ជប៉ុន (កំពុងសិក្សា)។',
			en: 'Khmer (Native), English (Fluent), Japanese (Learning / JLPT track).'
		}
	}
];
