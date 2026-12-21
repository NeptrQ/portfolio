import type { ProjectItem } from '#lib/types/portfolio.ts';

export const PROJECTS: ProjectItem[] = [
	{
		id: 'tradevault',
		category: 'fullstack',
		image: '/images/projects/tradevault.png',
		year: '2026',
		accent: '#2563EB',
		title: {
			en: 'TradeVault — Personal Trading Operating System',
			ja: 'TradeVault — トレード記録・分析プラットフォーム',
			km: 'TradeVault — ប្រព័ន្ធកំណត់ត្រា និងវិភាគការជួញដូរ'
		},
		subtitle: {
			en: 'Next.js • React • Supabase • Recharts',
			ja: 'Next.js・React・Supabase・Recharts',
			km: 'Next.js • React • Supabase • Recharts'
		},
		role: {
			en: 'Full-Stack Developer',
			ja: '設計・フルスタック開発（個人制作）',
			km: 'អ្នករចនា និងអភិវឌ្ឍ Full-Stack'
		},
		summary: {
			en: 'A full-stack trading journal and performance analytics web app featuring P&L dashboards, equity curves, a daily calendar, multi-account tracking, and a real-time risk position calculator.',
			ja: '損益（P&L）ダッシュボード、資産曲線、日別カレンダー、複数口座管理、リスク計算機能を備えたフルスタックのトレード分析 Web アプリです。',
			km: 'កម្មវិធី Web Full-Stack សម្រាប់តាមដានប្រាក់ចំណេញ/ខាត ខ្សែកោងដើមទុន ប្រតិទិនប្រចាំថ្ងៃ ការគ្រប់គ្រងគណនីច្រើន និងឧបករណ៍គណនាហានិភ័យ។'
		},
		impact: {
			en: 'Built interactive Recharts analytics, Supabase authentication & database persistence, and a rule-based Smart Review panel deployed live on Vercel.',
			ja: 'Recharts による可視化、Supabase の認証・データ永続化、ルールベースの振り返り機能を実装し、Vercel 上に公開しました。',
			km: 'បង្កើតតារាងវិភាគដោយ Recharts, ការរក្សាទុកទិន្នន័យលើ Supabase និងដាក់ដំណើរការផ្ទាល់លើ Vercel។'
		},
		highlights: {
			en: [
				'Dashboard tracking Net P&L, Win Rate, Profit Factor, and Average R-multiple',
				'Real-time risk-management calculator for position sizing before entering trades',
				'Visual daily P&L calendar, goal progress bars, and qualitative journal notes'
			],
			ja: [
				'勝率・プロフィットファクター・平均 R 倍率を可視化するダッシュボード',
				'口座残高と許容リスク率から適正サイズを即座に計算するリスク計算機',
				'日別トレードカレンダー、目標進捗バー、定性ジャーナル記録機能'
			],
			km: [
				'ផ្ទាំង Dashboard បង្ហាញ Win Rate, Profit Factor និង Avg R',
				'គណនាទំហំ Position និងហានិភ័យភ្លាមៗមុនពេលជួញដូរ',
				'តារាងប្រតិទិនប្រចាំថ្ងៃ និងកំណត់ហេតុតាមដានគោលដៅ'
			]
		},
		tech: ['React', 'Next.js', 'TypeScript', 'Supabase', 'Recharts', 'Tailwind CSS'],
		repoUrl: 'https://github.com/NeptrQ/tradevault',
		liveUrl: 'https://tradevault-15if-chi.vercel.app/'
	},
	{
		id: 'khmer-living-archive',
		category: 'fullstack',
		image: '/images/projects/farming-tools.png',
		year: '2026',
		accent: '#D97706',
		title: {
			en: 'Traditional Farming Tools — Khmer Living Archive',
			ja: 'クメール伝統農具デジタルアーカイブ',
			km: 'បណ្ណសាររស់នៃឧបករណ៍កសិកម្មខ្មែរ'
		},
		subtitle: {
			en: 'Next.js • React • PostgreSQL RLS • Bilingual (KH/EN)',
			ja: 'Next.js・React・PostgreSQL RLS・二言語対応',
			km: 'Next.js • React • PostgreSQL RLS • ពីរភាសា'
		},
		role: {
			en: 'Full-Stack Developer & Database Designer',
			ja: 'データベース設計・フルスタック実装',
			km: 'អ្នករចនា Database និងអភិវឌ្ឍ Web'
		},
		summary: {
			en: 'A bilingual Khmer/English digital museum preserving traditional Cambodian farming implements and elder oral histories from Kampong Cham Province, with community submissions and a moderation queue.',
			ja: 'カンボジア・コンポンチャム州の伝統農具と口承記録を保存する二言語（クメール語・英語）デジタルアーカイブです。一般公開カタログに加え、投稿と審査・公開フローを備えています。',
			km: 'សារមន្ទីរឌីជីថលពីរភាសា (ខ្មែរ/អង់គ្លេស) សម្រាប់អភិរក្សឧបករណ៍កសិកម្មបុរាណពីខេត្តកំពង់ចាម មានទាំងការបញ្ចូលទិន្នន័យពីសហគមន៍ និងការត្រួតពិនិត្យមុនផ្សព្វផ្សាយ។'
		},
		impact: {
			en: 'Protected contributor submissions and reviewer publishing at the PostgreSQL layer with Row-Level Security (RLS) and SECURITY DEFINER functions.',
			ja: 'Supabase PostgreSQL の行レベルセキュリティ（RLS）とサーバー関数により、不正な公開操作をデータベース層で防止しました。',
			km: 'ការពារសិទ្ធិបញ្ចូល និងការផ្សព្វផ្សាយនៅកម្រិត PostgreSQL ដោយប្រើ RLS និង SECURITY DEFINER។'
		},
		highlights: {
			en: [
				'Khmer-first bilingual UI with interactive specimen hotspots and detail modals',
				'Database-enforced submission workflow (pending → published / returned)',
				'Validated photo uploads (5 MB / MIME checks) stored in Supabase Storage'
			],
			ja: [
				'クメール語表示を優先した二言語 UI とインタラクティブな農具解説ビュー',
				'SQL 層で保護された投稿・差し戻し・公開ワークフロー',
				'ファイルサイズ・形式検証付きの安全な写真アップロード機能'
			],
			km: [
				'ចំណុចប្រទាក់អក្សរខ្មែរ និងអង់គ្លេស រួមជាមួយរូបភាពបង្ហាញចំណុចលម្អិត',
				'ប្រព័ន្ធពិនិត្យស្នើសុំ (pending → published / returned) ការពារដោយ RLS',
				'ពិនិត្យទំហំ និងប្រភេទរូបភាពមុនពេល Upload ទៅ Supabase Storage'
			]
		},
		tech: ['React', 'Next.js', 'JavaScript', 'Supabase', 'PostgreSQL RLS', 'Vercel'],
		repoUrl: 'https://github.com/NeptrQ/Traditional-Farming-Tools',
		liveUrl: 'https://traditional-farming-tools.vercel.app/'
	},
	{
		id: 'spiderweb',
		category: 'frontend',
		image: '/images/projects/spiderweb.png',
		year: '2025',
		accent: '#7C3AED',
		title: {
			en: 'SpiderWeb — Regional Spider Species Encyclopedia',
			ja: 'SpiderWeb — 地域別クモ図鑑 Web サイト',
			km: 'SpiderWeb — គេហទំព័រស្វែងយល់អំពីប្រភេទពីងពាង'
		},
		subtitle: {
			en: 'HTML5 • CSS3 • JavaScript • Interactive Filtering',
			ja: 'HTML5・CSS3・JavaScript・インタラクティブ図鑑',
			km: 'HTML5 • CSS3 • JavaScript • Interactive UI'
		},
		role: {
			en: 'Team Frontend Developer',
			ja: 'フロントエンド開発（チーム制作）',
			km: 'អ្នកអភិវឌ្ឍ Frontend (ការងារក្រុម)'
		},
		summary: {
			en: 'An interactive multi-page educational website introducing spider species across world regions (Asia, Europe, America, Africa, Australia) with dynamic region/danger-level filtering and visual cards.',
			ja: 'アジア・ヨーロッパ・アメリカ・アフリカ・オセアニアなど地域別のクモを学べる複数ページのインタラクティブ図鑑サイトです。地域や危険度による絞り込み検索を実装しました。',
			km: 'គេហទំព័រអប់រំដែលបង្ហាញអំពីប្រភេទពីងពាងតាមតំបន់នានាជុំវិញពិភពលោក មានមុខងារចម្រោះតាមតំបន់ និងកម្រិតគ្រោះថ្នាក់។'
		},
		impact: {
			en: 'Collaborated in a 4-page Git branch workflow (Home, Spider Database, Region, Contact) using vanilla JavaScript DOM filtering and responsive CSS styling.',
			ja: 'Git のブランチ運用を用いた 4 ページ構成のチーム開発を行い、JavaScript によるリアルタイムフィルタリングとレスポンシブデザインを構築しました。',
			km: 'សហការជាក្រុមតាម Git Branching Workflow (Home, Spider, Region, Contact) ដោយប្រើ JavaScript DOM Filtering និង CSS Responsive។'
		},
		highlights: {
			en: [
				'Dynamic JavaScript filtering by world region and danger level across 18+ species',
				'Multi-page architecture (`index.html`, `spider.html`, `region.html`, `contact.html`)',
				'Custom dark-theme visual layout with animated hero media and responsive cards'
			],
			ja: [
				'18 種以上のデータを地域・危険度別に即時絞り込みできる JavaScript フィルター',
				'役割分担された 4 ページ構成と統一されたダークテーマデザイン',
				'アニメーション付きヒーロー演出と視認性の高い図鑑カードレイアウト'
			],
			km: [
				'ចម្រោះទិន្នន័យជាង ១៨ ប្រភេទតាមតំបន់ និងកម្រិតគ្រោះថ្នាក់ដោយ JavaScript',
				'រចនាសម្ព័ន្ធ ៤ ទំព័រច្បាស់លាស់ និងរូបរាង Dark Theme ទាក់ទាញ',
				'សហការសរសេរកូដតាម GitHub Branch & Merge'
			]
		},
		tech: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
		repoUrl: 'https://github.com/Naraksa/spider-web-final-project'
	}
];
