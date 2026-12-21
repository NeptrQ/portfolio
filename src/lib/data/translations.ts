import type { CopyBundle, Language } from '#lib/types/portfolio.ts';

export const COPY: Record<Language, CopyBundle> = {
	en: {
		nav: {
			home: 'Home',
			about: 'About Me',
			projects: 'Projects',
			skills: 'Skills',
			connect: "Let's Connect"
		},
		hero: {
			eyebrow: 'Software Development Student · AUPP',
			nameWatermark: 'VANUTH',
			displayName: 'Srorn Vanuth',
			japaneseName: 'スロン・ヴァヌット',
			role: 'Full-Stack Web Developer',
			statement:
				'I build responsive web applications using React, Next.js, JavaScript, and PostgreSQL (Supabase)—focusing on clean user interfaces, database-layer security, and practical software that solves real problems.',
			moreAboutBtn: 'About Me',
			projectsBtn: 'View Projects',
			photoPendingLabel: 'Portrait Photo',
			photoPendingHint: 'Photo coming soon',
			floatLeft: 'React & Next.js',
			floatRight: 'AUPP · GPA 3.68',
			floatBottom: 'JavaScript & Python'
		},
		capabilities: {
			heading: 'What I Can Help You With',
			subheading: 'Practical areas backed by my real university and personal web projects'
		},
		archive: {
			watermarkTop: 'Visual',
			watermarkBottom: 'Archive',
			eyebrow: 'Live Project Screenshots',
			heading: 'A Quick Look at My Websites',
			inspectHint: 'Click any screenshot card to view project details and links'
		},
		toolkit: {
			eyebrow: 'What I Have Learned & Used',
			headingTop: 'My Technical',
			headingBottom: 'Toolkit',
			subheading: 'Select any tile to see where I learned and applied it in my projects.',
			usedInLabel: 'Applied in:'
		},
		showcase: {
			eyebrow: 'Featured Work',
			heading: 'Beyond the Code',
			filters: {
				all: 'All Projects (3)',
				fullstack: 'Full-Stack & Database',
				frontend: 'Frontend & UI'
			},
			roleLabel: 'Role',
			impactLabel: 'Engineering Highlight',
			caseStudyBtn: 'Case Study',
			codeBtn: 'GitHub',
			liveBtn: 'Live Site',
			modalClose: 'Close',
			highlightsTitle: 'Key Implementation Highlights'
		},
		about: {
			eyebrow: 'Background',
			heading: 'About Me & How I Work',
			lead: 'A Year 3 Software Development student at AUPP focused on building clean, useful web applications and continuously improving every day.',
			cards: [
				{
					tag: 'Education • AUPP',
					title: 'American University of Phnom Penh',
					meta: 'B.S. in Software Development • Year 3 • GPA 3.68 (Class of 2028)',
					body: 'Studying software engineering, data structures (Java), web development (React/Next.js/JS), databases (PostgreSQL/Supabase), and Japanese language.'
				},
				{
					tag: 'How I Build',
					title: 'Clean UI & Database Security',
					meta: 'React • Next.js • Supabase RLS • Git & GitHub',
					body: 'I focus on making websites mobile-friendly and easy to use while protecting user data at the database level with Row-Level Security.'
				},
				{
					tag: 'Languages',
					title: 'Trilingual Communication',
					meta: 'Khmer (Native) • English (Fluent) • Japanese (Studying)',
					body: 'Comfortable collaborating in English and Khmer, and actively studying Japanese to work effectively with Japanese engineering teams.'
				}
			]
		},
		cta: {
			heading: 'Great Things Begin Together.',
			subtitle:
				'Open to software engineering internships, collaborative projects, and junior developer roles. Feel free to reach out anytime.',
			emailLabel: 'Email',
			telegramLabel: 'Telegram',
			phoneLabel: 'Phone'
		},
		contactModal: {
			title: 'Contact Srorn Vanuth',
			subtitle:
				'Send an email directly via Gmail or your mail app, or reach me on Telegram & Phone.',
			subjectLabel: 'Subject',
			subjectPlaceholder: 'Internship / Project Inquiry',
			messageLabel: 'Message',
			messagePlaceholder: 'Hello Vanuth, I would like to connect regarding...',
			sendGmailBtn: 'Send via Gmail',
			openMailAppBtn: 'Open Mail App',
			copyEmailBtn: 'Copy Email',
			copyPhoneBtn: 'Copy Phone',
			copiedLabel: 'Copied!',
			openTelegramBtn: 'Chat on Telegram',
			callNowBtn: 'Call Now',
			directInfoTitle: 'Direct Contact Details',
			closeBtn: 'Close'
		},
		footer: {
			tagline: 'Web applications built with React, Next.js, JavaScript, Python & Supabase.',
			quickLinksTitle: 'Quick Links',
			connectTitle: 'Connect With Me',
			copyright: '© 2026 Srorn Vanuth — Portfolio built with SvelteKit & Cloudflare Workers'
		}
	},

	ja: {
		nav: {
			home: 'ホーム',
			about: '自己紹介',
			projects: '制作実績',
			skills: 'スキル',
			connect: 'お問い合わせ'
		},
		hero: {
			eyebrow: 'ソフトウェア開発専攻 • AUPP 3年生',
			nameWatermark: 'VANUTH',
			displayName: 'スロン・ヴァヌット（Srorn Vanuth）',
			japaneseName: 'SRORN VANUTH',
			role: 'フルスタック Web デベロッパー',
			statement:
				'React・Next.js・JavaScript・PostgreSQL（Supabase）を中心に、使いやすく実用的な Web アプリケーションを開発しています。見やすい UI とデータベース層のセキュリティ設計を大切にしています。',
			moreAboutBtn: '自己紹介を見る',
			projectsBtn: '制作実績を見る',
			photoPendingLabel: 'プロフィール写真',
			photoPendingHint: '写真準備中',
			floatLeft: 'React & Next.js',
			floatRight: 'AUPP 3年・GPA 3.68',
			floatBottom: 'JavaScript & Python'
		},
		capabilities: {
			heading: 'できること・得意領域',
			subheading: '大学および個人開発で取り組んできた 4 つの実践スキル'
		},
		archive: {
			watermarkTop: 'Visual',
			watermarkBottom: 'Archive',
			eyebrow: '制作サイトのスクリーンショット',
			heading: '実際に開発した Web サイト',
			inspectHint: 'カードをクリックすると詳細やリンクをご覧いただけます'
		},
		toolkit: {
			eyebrow: '習得・使用技術',
			headingTop: 'My Technical',
			headingBottom: 'Toolkit',
			subheading: '各タイルをクリックすると、実際の制作や授業での活用内容を確認できます。',
			usedInLabel: '主な使用場所：'
		},
		showcase: {
			eyebrow: '主要プロジェクト',
			heading: 'Beyond the Code',
			filters: {
				all: 'すべて (3)',
				fullstack: 'フルスタック・DB',
				frontend: 'フロントエンド・UI'
			},
			roleLabel: '担当',
			impactLabel: '工夫したポイント',
			caseStudyBtn: '詳細を見る',
			codeBtn: 'GitHub',
			liveBtn: '公開サイト',
			modalClose: '閉じる',
			highlightsTitle: '主な実装内容'
		},
		about: {
			eyebrow: 'プロフィール',
			heading: '自己紹介と開発スタイル',
			lead: 'AUPP でソフトウェア開発を学びながら、日々の実装を通じて使いやすい Web サービス作りに取り組んでいます。',
			cards: [
				{
					tag: '学歴 • AUPP',
					title: 'American University of Phnom Penh',
					meta: 'ソフトウェア開発専攻・3年生 • GPA 3.68（2028年卒業予定）',
					body: 'データ構造（Java）、Web 開発（React / Next.js / JS）、データベース（PostgreSQL / Supabase）、および日本語を学んでいます。'
				},
				{
					tag: '開発への意識',
					title: '使いやすい UI と DB セキュリティ',
					meta: 'React • Next.js • Supabase RLS • Git & GitHub',
					body: 'スマホ対応の見やすい画面設計に加え、Supabase PostgreSQL の行レベルセキュリティ（RLS）でデータを安全に管理します。'
				},
				{
					tag: '言語スキル',
					title: '3言語でのコミュニケーション',
					meta: 'クメール語（母語）・英語（流暢）・日本語（学習中）',
					body: '英語・クメール語での開発協働に加え、日本のチームとも円滑に連携できるよう日本語の習得を続けています。'
				}
			]
		},
		cta: {
			heading: 'Great Things Begin Together.',
			subtitle:
				'インターンシップや開発のご相談、採用に関するご連絡をお待ちしております。お気軽にお問い合わせください。',
			emailLabel: 'メール',
			telegramLabel: 'Telegram',
			phoneLabel: '電話番号'
		},
		contactModal: {
			title: 'スロン・ヴァヌットへのご連絡',
			subtitle:
				'Gmail またはメールアプリからメッセージを送信、または Telegram・お電話でご連絡いただけます。',
			subjectLabel: '件名',
			subjectPlaceholder: 'インターンシップ・採用について',
			messageLabel: 'メッセージ',
			messagePlaceholder: 'こんにちは。ポートフォリオを拝見し、ご連絡いたしました。',
			sendGmailBtn: 'Gmail で送信',
			openMailAppBtn: 'メールアプリを開く',
			copyEmailBtn: 'メールをコピー',
			copyPhoneBtn: '電話番号をコピー',
			copiedLabel: 'コピーしました',
			openTelegramBtn: 'Telegram で連絡',
			callNowBtn: '電話をかける',
			directInfoTitle: '直接のご連絡先',
			closeBtn: '閉じる'
		},
		footer: {
			tagline: 'React・Next.js・JavaScript・Python・Supabase による Web 開発。',
			quickLinksTitle: 'クイックリンク',
			connectTitle: '連絡先',
			copyright: '© 2026 Srorn Vanuth — SvelteKit & Cloudflare Workers で構築'
		}
	},

	km: {
		nav: {
			home: 'ទំព័រដើម',
			about: 'អំពីខ្ញុំ',
			projects: 'គម្រោង',
			skills: 'ជំនាញ',
			connect: 'ទំនាក់ទំនង'
		},
		hero: {
			eyebrow: 'និស្សិតអភិវឌ្ឍន៍កម្មវិធី • AUPP',
			nameWatermark: 'VANUTH',
			displayName: 'ស្រន វ៉ាន់នុត (Srorn Vanuth)',
			japaneseName: 'スロン・ヴァヌット',
			role: 'Full-Stack Web Developer',
			statement:
				'ខ្ញុំបង្កើតកម្មវិធី Web ដោយប្រើ React, Next.js, JavaScript និង PostgreSQL (Supabase)—ដោយផ្តោតលើចំណុចប្រទាក់ស្អាត ងាយស្រួលប្រើ និងសុវត្ថិភាពទិន្នន័យកម្រិត Database។',
			moreAboutBtn: 'ស្គាល់ខ្ញុំបន្ថែម',
			projectsBtn: 'មើលស្នាដៃ',
			photoPendingLabel: 'រូបភាពផ្ទាល់ខ្លួន',
			photoPendingHint: 'នឹងបន្ថែមរូបភាពឆាប់ៗនេះ',
			floatLeft: 'React & Next.js',
			floatRight: 'AUPP · GPA 3.68',
			floatBottom: 'JavaScript & Python'
		},
		capabilities: {
			heading: 'អ្វីដែលខ្ញុំអាចជួយអ្នកបាន',
			subheading: 'ជំនាញជាក់ស្តែងទាំង ៤ ផ្នែកដែលខ្ញុំបានអនុវត្តក្នុងគម្រោងសិក្សា និងគម្រោងផ្ទាល់ខ្លួន'
		},
		archive: {
			watermarkTop: 'Visual',
			watermarkBottom: 'Archive',
			eyebrow: 'រូបភាពគេហទំព័រពិត',
			heading: 'ទិដ្ឋភាពនៃគេហទំព័រដែលខ្ញុំបានបង្កើត',
			inspectHint: 'ចុចលើរូបភាពណាមួយដើម្បីមើលព័ត៌មានលម្អិត និងតំណភ្ជាប់'
		},
		toolkit: {
			eyebrow: 'បច្ចេកវិទ្យាដែលខ្ញុំបានរៀន និងប្រើ',
			headingTop: 'My Technical',
			headingBottom: 'Toolkit',
			subheading: 'ចុចលើឧបករណ៍នីមួយៗដើម្បីមើលពីកន្លែងដែលខ្ញុំបានប្រើវា។',
			usedInLabel: 'ប្រើក្នុង៖'
		},
		showcase: {
			eyebrow: 'ស្នាដៃសំខាន់ៗ',
			heading: 'Beyond the Code',
			filters: {
				all: 'ទាំងអស់ (3)',
				fullstack: 'Full-Stack & DB',
				frontend: 'Frontend & UI'
			},
			roleLabel: 'តួនាទី',
			impactLabel: 'ចំណុចពិសេស',
			caseStudyBtn: 'មើលលម្អិត',
			codeBtn: 'GitHub',
			liveBtn: 'គេហទំព័រផ្ទាល់',
			modalClose: 'បិទ',
			highlightsTitle: 'លក្ខណៈពិសេសសំខាន់ៗ'
		},
		about: {
			eyebrow: 'ប្រវត្តិសិក្សា និងរបៀបធ្វើការ',
			heading: 'អំពីខ្ញុំ និងស្តង់ដារការងារ',
			lead: 'និស្សិតអភិវឌ្ឍន៍កម្មវិធីឆ្នាំទី ៣ នៅ AUPP ដែលផ្តោតលើការបង្កើតកម្មវិធី Web ស្អាត និងមានប្រយោជន៍។',
			cards: [
				{
					tag: 'ការសិក្សា • AUPP',
					title: 'American University of Phnom Penh',
					meta: 'B.S. in Software Development • ឆ្នាំទី ៣ • GPA 3.68',
					body: 'សិក្សា Data Structures (Java), Web Development (React/Next.js/JS), Database (PostgreSQL/Supabase) និងភាសាជប៉ុន។'
				},
				{
					tag: 'របៀបបង្កើតកម្មវិធី',
					title: 'UI ស្អាត និងសុវត្ថិភាព Database',
					meta: 'React • Next.js • Supabase RLS • Git & GitHub',
					body: 'ផ្តោតលើការរចនាដែលប្រើបានល្អលើទូរស័ព្ទ និងការពារទិន្នន័យនៅកម្រិត PostgreSQL RLS។'
				},
				{
					tag: 'ភាសា',
					title: 'ទំនាក់ទំនង ៣ ភាសា',
					meta: 'ខ្មែរ (កំណើត) • អង់គ្លេស (ស្ទាត់) • ជប៉ុន (កំពុងសិក្សា)',
					body: 'អាចសហការការងារជាភាសាខ្មែរ និងអង់គ្លេសបានល្អ និងកំពុងអភិវឌ្ឍភាសាជប៉ុនបន្ថែម។'
				}
			]
		},
		cta: {
			heading: 'Great Things Begin Together.',
			subtitle: 'បើកទូលាយសម្រាប់ឱកាសហាត់ការ គម្រោងសហការ និងការងារអភិវឌ្ឍន៍កម្មវិធី។ សូមទាក់ទងមកខ្ញុំគ្រប់ពេល។',
			emailLabel: 'អ៊ីមែល',
			telegramLabel: 'Telegram',
			phoneLabel: 'ទូរស័ព្ទ'
		},
		contactModal: {
			title: 'ទំនាក់ទំនង ស្រន វ៉ាន់នុត',
			subtitle: 'ផ្ញើអ៊ីមែលតាម Gmail ឬកម្មវិធីអ៊ីមែល ឬទាក់ទងតាម Telegram និងទូរស័ព្ទ។',
			subjectLabel: 'ប្រធានបទ',
			subjectPlaceholder: 'សាកសួរអំពីការងារ ឬគម្រោង',
			messageLabel: 'សារ',
			messagePlaceholder: 'សួស្តី វ៉ាន់នុត ខ្ញុំចង់ទាក់ទងអំពី...',
			sendGmailBtn: 'ផ្ញើតាម Gmail',
			openMailAppBtn: 'បើកកម្មវិធីអ៊ីមែល',
			copyEmailBtn: 'ចម្លងអ៊ីមែល',
			copyPhoneBtn: 'ចម្លងលេខទូរស័ព្ទ',
			copiedLabel: 'បានចម្លង!',
			openTelegramBtn: 'ឆាតតាម Telegram',
			callNowBtn: 'ហៅទូរស័ព្ទ',
			directInfoTitle: 'ព័ត៌មានទំនាក់ទំនងផ្ទាល់',
			closeBtn: 'បិទ'
		},
		footer: {
			tagline: 'កម្មវិធី Web បង្កើតដោយ React, Next.js, JavaScript, Python & Supabase។',
			quickLinksTitle: 'តំណភ្ជាប់រហ័ស',
			connectTitle: 'ទំនាក់ទំនង',
			copyright: '© 2026 Srorn Vanuth — បង្កើតដោយ SvelteKit & Cloudflare Workers'
		}
	}
};
