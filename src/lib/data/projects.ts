import type { ProjectItem } from '#lib/types/portfolio.ts';

export const PROJECTS: ProjectItem[] = [
	{
		id: 'khmer-living-archive',
		category: 'security',
		year: '2026',
		accent: '#D97706',
		title: {
			ja: 'クメール農具デジタルアーカイブ',
			km: 'បណ្ណសាររស់នៃឧបករណ៍កសិកម្មខ្មែរ',
			en: 'The Khmer Living Archive'
		},
		subtitle: {
			ja: 'Next.js・PostgreSQL RLS・二言語対応文化アーカイブ',
			km: 'Next.js • PostgreSQL RLS • បណ្ណសារពីរភាសា',
			en: 'Next.js • PostgreSQL RLS • Bilingual Heritage Platform'
		},
		summary: {
			ja: 'カンボジア・コンポンチャム州の伝統的な農具と口承記録を保存する二言語（クメール語・英語）アーカイブです。投稿から審査、公開までを一貫して管理できます。',
			km: 'បណ្ណសារឌីជីថលពីរភាសា (ខ្មែរ/អង់គ្លេស) សម្រាប់អភិរក្សឧបករណ៍កសិកម្មបុរាណ និងការចងចាំពីខេត្តកំពង់ចាម។',
			en: 'A bilingual Khmer/English cultural archive preserving traditional Cambodian farming implements and oral histories from Kampong Cham Province.'
		},
		impact: {
			ja: 'Supabase PostgreSQL の行レベルセキュリティ（RLS）と SECURITY DEFINER 関数により、ブラウザからの不正公開をデータベース層で完全に遮断しました。',
			km: 'ការពារសុវត្ថិភាពដោយ PostgreSQL RLS និងមុខងារ SECURITY DEFINER ដើម្បីទប់ស្កាត់ការក្លែងបន្លំពី Browser Console។',
			en: 'Enforced database-level moderation with PostgreSQL RLS policies and SECURITY DEFINER RPCs, blocking all client-side publish bypasses.'
		},
		tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL RLS', 'Vercel'],
		repoUrl: 'https://github.com/NeptrQ/Traditional-Farming-Tools',
		liveUrl: 'https://traditional-farming-tools.vercel.app/'
	},
	{
		id: 'tradevault',
		category: 'fullstack',
		year: '2026',
		accent: '#0EA5E9',
		title: {
			ja: 'TradeVault 取引分析プラットフォーム',
			km: 'TradeVault ប្រព័ន្ធវិភាគ និងកំណត់ត្រាជួញដូរ',
			en: 'TradeVault Analytics Platform'
		},
		subtitle: {
			ja: 'TypeScript・フルスタック資産・損益トラッキング',
			km: 'TypeScript • ផ្ទាំងគ្រប់គ្រងប្រតិបត្តិការ • Supabase',
			en: 'TypeScript • Full-Stack Trading Journal • Vercel'
		},
		summary: {
			ja: '損益（P&L）ダッシュボード、資産曲線、日別カレンダー、複数口座管理を備えた TypeScript 製のフルスタック取引記録・分析プラットフォームです。',
			km: 'វេទិកា TypeScript ពេញលេញសម្រាប់តាមដានប្រតិបត្តិការជួញដូរ តារាងប្រាក់ចំណេញ/ខាត ប្រតិទិនប្រចាំថ្ងៃ និងគណនីច្រើន។',
			en: 'A full-stack TypeScript trading journal featuring P&L analytics, equity curves, a daily trading calendar, and multi-account tracking.'
		},
		impact: {
			ja: '厳格な TypeScript 型定義とレスポンシブな分析 UI を組み合わせ、複雑な時系列トレードデータを直感的に可視化しました。',
			km: 'បង្កើតឡើងដោយប្រើ TypeScript តឹងរ៉ឹង និង UI វិភាគទិន្នន័យដែលងាយស្រួលមើលទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ។',
			en: 'Built with strict TypeScript, reusable component architecture, and responsive data visualization deployed to Vercel.'
		},
		tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Supabase', 'Vercel'],
		repoUrl: 'https://github.com/NeptrQ/tradevault',
		liveUrl: 'https://tradevault-15if-chi.vercel.app/'
	},
	{
		id: 'ecommerce-microservices',
		category: 'cloud',
		year: '2026',
		accent: '#10B981',
		title: {
			ja: 'Eコマース・マイクロサービス基盤',
			km: 'ប្រព័ន្ធ E-Commerce Microservices លើ Kubernetes',
			en: 'E-Commerce Microservices Platform'
		},
		subtitle: {
			ja: 'Kubernetes・NGINX Ingress・API Gateway・分散ログ',
			km: 'Kubernetes • NGINX Ingress • Docker Compose • MongoDB',
			en: 'Kubernetes • NGINX Ingress • Docker • MongoDB'
		},
		summary: {
			ja: 'API Gateway、認証、商品、注文、登録の各サービスを分離し、Docker Compose および Kubernetes（Minikube）上で動作するクラウドネイティブ基盤です。',
			km: 'ស្ថាបត្យកម្ម Microservices ដែលបំបែកសេវាកម្ម API Gateway, Auth, Product, Order និង Register ដំណើរការលើ Docker និង Kubernetes។',
			en: 'A cloud-native Node.js microservices architecture with an API Gateway, Auth/Product/Order services, NGINX Ingress, and MongoDB.'
		},
		impact: {
			ja: 'BusyBox サイドカーによるログ収集と NGINX Ingress ルーティングを実装し、コンテナ単位のスケーラビリティと障害分離を実現しました。',
			km: 'រៀបចំ BusyBox sidecar logging និង NGINX Ingress ដើម្បីគ្រប់គ្រងចរាចរណ៍ទិន្នន័យ និងតាមដាន Log តាម Container នីមួយៗ។',
			en: 'Implemented NGINX Ingress routing and BusyBox sidecar logging across Kubernetes pods for clean service isolation.'
		},
		tech: ['Node.js', 'Kubernetes', 'Docker', 'NGINX Ingress', 'MongoDB'],
		repoUrl: 'https://github.com/NeptrQ/ecommerce-microservices'
	},
	{
		id: 'student-management-k8s',
		category: 'cloud',
		year: '2026',
		accent: '#8B5CF6',
		title: {
			ja: '学生管理マイクロサービス（K8s）',
			km: 'ប្រព័ន្ធគ្រប់គ្រងនិស្សិត Microservices លើ K8s',
			en: 'Student Management on Kubernetes'
		},
		subtitle: {
			ja: 'マルチポッド構成・API Gateway・MongoDB Atlas',
			km: 'Multi-Pod Kubernetes • API Gateway • MongoDB Atlas',
			en: 'Multi-Pod Kubernetes • API Gateway • MongoDB Atlas'
		},
		summary: {
			ja: 'API Gateway（Port 5000）、登録サービス（5001）、削除サービス（5002）を独立した Kubernetes Pod としてデプロイし、MongoDB Atlas と連携したシステムです。',
			km: 'ប្រព័ន្ធចុះឈ្មោះ និងគ្រប់គ្រងនិស្សិតដែលចែកចេញជា API Gateway និង Microservices ដាច់ដោយឡែកលើ Kubernetes Pods ជាមួយ MongoDB Atlas។',
			en: 'A distributed student registration and management API deployed across multi-pod Kubernetes services backed by MongoDB Atlas.'
		},
		impact: {
			ja: 'Pod 間のサービスディスカバリと YAML マニフェスト設計により、単一障害点を減らした安定した API 連携を構築しました。',
			km: 'រៀបចំ Kubernetes Pod និង Service YAML ដើម្បីឱ្យសេវាកម្មនីមួយៗទំនាក់ទំនងគ្នាបានរលូន និងមានស្ថិរភាព។',
			en: 'Configured Kubernetes Pod/Service YAML manifests for clean inter-service routing and cloud database persistence.'
		},
		tech: ['Node.js', 'Kubernetes', 'MongoDB Atlas', 'REST API', 'Docker'],
		repoUrl: 'https://github.com/NeptrQ/student-management-microservices'
	}
];
