import type { Locale } from './site';

export type Offering = {
	id: string;
	title: Record<Locale, string>;
	titleParts: Record<Locale, readonly string[]>;
	body: Record<Locale, string>;
};

/** できること。縦リストで見せる */
export const OFFERINGS: readonly Offering[] = [
	{
		id: 'web',
		title: {
			ja: 'コーポレートサイト・LP制作と計測・検索基盤の実装',
			en: 'Corporate sites, landing pages, measurement, and search foundations',
		},
		titleParts: {
			ja: ['コーポレートサイト・LP制作', '計測・検索基盤の実装'],
			en: ['Corporate sites and landing pages', 'measurement and search foundations'],
		},
		body: {
			ja: 'レスポンシブ設計に加え、公式LINEへの相談導線・基本設定やメールでの問い合わせ導線を設計します。Google Search Console・GA4・構造化データなど、検索エンジンとAIに正しく伝わる土台づくりと計測設計まで対応します。',
			en: 'I design responsive pages and inquiry paths to official LINE or email. I also set up Google Search Console, GA4, and structured data so search engines and AI systems can read the site correctly.',
		},
	},
	{
		id: 'mvp',
		title: {
			ja: '要件定義からの高速MVP・業務Webアプリ開発',
			en: 'Fast MVPs and business web apps from requirements',
		},
		titleParts: {
			ja: ['要件定義からの高速MVP', '業務Webアプリ開発'],
			en: ['Fast MVPs from requirements', 'business web app development'],
		},
		body: {
			ja: 'Vercel や Cloudflare などを使い、画面案だけでなく、実際に触れる動くWebモックで上流の認識を早めにすり合わせます。',
			en: 'Using platforms such as Vercel and Cloudflare, I align early with a working web mock you can actually click through, not only static screens.',
		},
	},
	{
		id: 'scope',
		title: {
			ja: '利益・ビジネスインパクト視点での機能取捨選択',
			en: 'Feature selection based on business impact',
		},
		titleParts: {
			ja: ['利益・ビジネスインパクト視点', '機能の取捨選択'],
			en: ['Feature selection based on', 'business impact'],
		},
		body: {
			ja: '「今やる／後回し／やらない」を整理し、目的に効かない機能の作り込みを防ぎます。',
			en: 'I sort work into do now, later, or not at all, so we do not overbuild features that do not serve the goal.',
		},
	},
	{
		id: 'governance',
		title: {
			ja: 'プロジェクト推進・組織マネジメント・社内ICT／セキュリティガバナンス',
			en: 'Project delivery, team management, and internal ICT / security governance',
		},
		titleParts: {
			ja: ['プロジェクト推進・組織マネジメント', '社内ICT／セキュリティガバナンス'],
			en: ['Project delivery and team management', 'internal ICT and security governance'],
		},
		body: {
			ja: '開発チームの運営に加え、IT資産・権限管理・セキュリティ統制の実務経験を、進行と品質の土台として活かします。',
			en: 'I bring hands-on experience running development teams and managing IT assets, access, and security controls.',
		},
	},
];

export type CaseStudy = {
	id: 'recruit' | 'resale' | 'lp' | 'ict';
	title: Record<Locale, string>;
	titleParts: Record<Locale, readonly string[]>;
	problem: Record<Locale, string>;
	role: Record<Locale, string>;
	outcome: Record<Locale, string>;
	mockLabel: Record<Locale, string>;
};

/** 実績。法人名・プロダクト名は出さず、業務・機能・役割だけで書く */
export const CASE_STUDIES: readonly CaseStudy[] = [
	{
		id: 'recruit',
		title: {
			ja: '人材採用・マッチングプラットフォームの開発・プロダクト推進',
			en: 'Development and product delivery for a hiring and matching platform',
		},
		titleParts: {
			ja: ['人材採用・マッチング', 'プラットフォームの開発・プロダクト推進'],
			en: ['Hiring and matching platform', 'development and product delivery'],
		},
		problem: {
			ja: '求職者と求人の情報が分かれ、選考の進み具合を関係者が同じ目線で追いにくい状態。',
			en: 'Candidate and job data lived apart, so stakeholders could not follow hiring progress from the same view.',
		},
		role: {
			ja: '一覧と進捗管理の画面設計・開発、およびプロダクト推進を担当。',
			en: 'Designed and built list and progress screens, and drove product delivery.',
		},
		outcome: {
			ja: '求職者・求人・選考状況を一覧で確認できる管理画面として、日常業務で使える状態まで整備。',
			en: 'Delivered an admin view where candidates, jobs, and hiring status can be checked in daily work.',
		},
		mockLabel: {
			ja: '求職者・求人の一覧と進捗管理画面の操作イメージ',
			en: 'Interactive preview of candidate, job, and progress screens',
		},
	},
	{
		id: 'resale',
		title: {
			ja: 'チケット二次流通・リセール業務の管理システム設計・開発・保守',
			en: 'Design, development, and maintenance of a ticket resale operations system',
		},
		titleParts: {
			ja: ['チケット二次流通・リセール業務', '管理システムの設計・開発・保守'],
			en: ['Ticket resale operations', 'system design, development, and maintenance'],
		},
		problem: {
			ja: '出品、在庫、精算の状況が担当者ごとに分散し、確認と引き継ぎに手間がかかる状態。',
			en: 'Listing, inventory, and settlement status were split across people, which slowed checks and handovers.',
		},
		role: {
			ja: '出品・在庫・精算を扱う管理システムの設計、開発、保守を担当。',
			en: 'Designed, built, and maintained the admin system for listings, inventory, and settlement.',
		},
		outcome: {
			ja: '業務の流れに沿って状況を追える管理画面として、運用と改修を継続できる状態を構築。',
			en: 'Built a workflow view that can be operated and improved over time.',
		},
		mockLabel: {
			ja: '出品・在庫・精算管理画面の操作イメージ',
			en: 'Interactive preview of listing, inventory, and settlement screens',
		},
	},
	{
		id: 'lp',
		title: {
			ja: 'コーポレートサイト・LP制作と計測・LINE相談導線の設計',
			en: 'Corporate site and landing page production, measurement, and LINE inquiry flow',
		},
		titleParts: {
			ja: ['コーポレートサイト・LP制作', '計測・LINE相談導線の設計'],
			en: ['Corporate site and landing pages', 'measurement and LINE inquiry flow'],
		},
		problem: {
			ja: 'サイトを公開しても、問い合わせまでの導線と、検索・計測の土台が揃っていない状態。',
			en: 'The site could be published, but inquiry paths and the search/measurement foundation were incomplete.',
		},
		role: {
			ja: 'LP構成、Search Console / GA4 の計測、公式LINEへの相談導線・基本設定を担当。',
			en: 'Designed and implemented the page structure, Search Console / GA4 measurement, and the official LINE inquiry path.',
		},
		outcome: {
			ja: '訪問者が内容を読み、相談まで進める導線と、計測できる土台を整備。',
			en: 'Put inquiry paths and measurement in place so visitors can read the offer and reach contact.',
		},
		mockLabel: {
			ja: 'LP構成・計測・公式LINE導線の操作イメージ',
			en: 'Interactive preview of landing page structure, measurement, and LINE inquiry flow',
		},
	},
	{
		id: 'ict',
		title: {
			ja: '社内ICT管理・セキュリティガバナンス・開発組織運営',
			en: 'Internal ICT management, security governance, and development operations',
		},
		titleParts: {
			ja: ['社内ICT管理・セキュリティガバナンス', '開発組織運営'],
			en: ['Internal ICT and security governance', 'development operations'],
		},
		problem: {
			ja: 'IT資産や権限の所在が台帳と運用で揃っておらず、開発組織の進行も属人化しやすい状態。',
			en: 'IT assets and access were not aligned in ledgers and operations, and delivery depended too much on individuals.',
		},
		role: {
			ja: 'IT資産・権限管理の台帳整備、運用フロー、開発組織の運営を担当。',
			en: 'Maintained IT asset and access ledgers, operating flows, and development-team operations.',
		},
		outcome: {
			ja: '誰が何を使えるかを確認できる台帳と、申請から権限変更までの運用の型を整備。',
			en: 'Established a ledger of who can use what, plus a repeatable flow from request to access change.',
		},
		mockLabel: {
			ja: '開発組織運営・セキュリティ・社内ICT基盤の推進図',
			en: 'Interactive map of development operations, security, and internal ICT',
		},
	},
];

export type ProcessStep = {
	id: string;
	title: Record<Locale, string>;
	body: Record<Locale, string>;
};

export type ProcessFlowStep = {
	id: string;
	icon: 'chat' | 'doc' | 'layout' | 'design' | 'build' | 'launch' | 'mock';
	title: Record<Locale, string>;
	todo: Record<Locale, string>;
	check: Record<Locale, string>;
};

export const PROCESS_FLOWS = {
	web: [
		{
			id: 'hearing',
			icon: 'chat',
			title: { ja: '初回ヒアリング', en: 'Kickoff hearing' },
			todo: {
				ja: '課題・目的・ご予算感・公開時期をオンラインで伺います。',
				en: 'I ask online about the goal, budget range, and launch timing.',
			},
			check: {
				ja: '現状の課題と、公開したい時期をお知らせください。',
				en: 'Please share the current issues and preferred launch timing.',
			},
		},
		{
			id: 'estimate',
			icon: 'doc',
			title: { ja: 'お見積り・ご契約', en: 'Estimate and agreement' },
			todo: {
				ja: '範囲とスケジュール・費用を明確にご提示し、合意します。',
				en: 'I present scope, schedule, and cost, then we agree.',
			},
			check: {
				ja: '範囲と費用をご確認のうえ、ご契約ください。',
				en: 'Please review the scope and cost before we start.',
			},
		},
		{
			id: 'sitemap',
			icon: 'layout',
			title: { ja: '構成・サイトマップ作成', en: 'Structure and sitemap' },
			todo: {
				ja: 'ページ構成と導線設計を整理します。',
				en: 'I organize page structure and inquiry paths.',
			},
			check: {
				ja: '必要なページと導線をご確認ください。',
				en: 'Please review the pages and paths.',
			},
		},
		{
			id: 'design',
			icon: 'design',
			title: { ja: 'デザイン作成・ご確認', en: 'Design review' },
			todo: {
				ja: 'トンマナ・レイアウトをプレビューURL等で確認いただきます。',
				en: 'You review tone and layout on a preview URL.',
			},
			check: {
				ja: '見た目と文言の修正点をお知らせください。',
				en: 'Please send visual and copy feedback.',
			},
		},
		{
			id: 'build',
			icon: 'build',
			title: { ja: '実装・計測／LINE導線設定', en: 'Build, measurement, and LINE path' },
			todo: {
				ja: 'レスポンシブ実装に加え、Search Console・GA4・公式LINEへの相談導線・基本設定を組み込みます。',
				en: 'I implement responsive pages and set up Search Console, GA4, and the official LINE inquiry path.',
			},
			check: {
				ja: '表示・計測・相談導線をご確認ください。',
				en: 'Please check display, measurement, and the inquiry path.',
			},
		},
		{
			id: 'launch',
			icon: 'launch',
			title: { ja: '公開・運用サポート', en: 'Launch and support' },
			todo: {
				ja: '本番公開と、公開後の軽微な調整・保守に対応します。',
				en: 'I publish the site and support small post-launch adjustments.',
			},
			check: {
				ja: '公開後の確認結果をお知らせください。',
				en: 'Please share any post-launch findings.',
			},
		},
	],
	app: [
		{
			id: 'hearing',
			icon: 'chat',
			title: { ja: '初回ヒアリング', en: 'Kickoff hearing' },
			todo: {
				ja: '現場の業務フローと課題を整理します。',
				en: 'I map the current workflow and problems.',
			},
			check: {
				ja: '業務の流れと困っている点をお知らせください。',
				en: 'Please describe the workflow and pain points.',
			},
		},
		{
			id: 'estimate',
			icon: 'doc',
			title: { ja: 'お見積り・ご契約', en: 'Estimate and agreement' },
			todo: {
				ja: '要件定義から開発の進め方と費用をご提示します。',
				en: 'I present the path from requirements to development, and the cost.',
			},
			check: {
				ja: '進め方と費用をご確認ください。',
				en: 'Please review the approach and cost.',
			},
		},
		{
			id: 'mock',
			icon: 'mock',
			title: { ja: '要件定義・動く試作品で確認', en: 'Requirements and working prototype' },
			todo: {
				ja: '実際に触れるWebモックで、上流の認識をすり合わせます。',
				en: 'We align early with a web mock you can click through.',
			},
			check: {
				ja: '画面と業務の流れをご確認ください。',
				en: 'Please review the screens and workflow.',
			},
		},
		{
			id: 'build',
			icon: 'build',
			title: { ja: '開発・テスト', en: 'Development and testing' },
			todo: {
				ja: '設計・実装・受け入れ確認を段階的に進めます。',
				en: 'I proceed through design, implementation, and acceptance checks.',
			},
			check: {
				ja: '受け入れ確認の結果をお知らせください。',
				en: 'Please share acceptance feedback.',
			},
		},
		{
			id: 'launch',
			icon: 'launch',
			title: { ja: '公開・保守運用', en: 'Launch and maintenance' },
			todo: {
				ja: '本番リリース後の改善と安定運用をサポートします。',
				en: 'I support improvements and stable operation after release.',
			},
			check: {
				ja: '運用上の改善点をお知らせください。',
				en: 'Please share operational improvement points.',
			},
		},
	],
} as const satisfies Record<'web' | 'app', readonly ProcessFlowStep[]>;
