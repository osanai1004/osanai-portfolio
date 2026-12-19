import type { Locale } from './site';

export type Offering = {
	id: string;
	title: Record<Locale, string>;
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
		body: {
			ja: 'レスポンシブ設計に加え、公式LINEやメールへの問い合わせ導線を設計します。Google Search Console・GA4・構造化データなど、検索エンジンとAIに正しく伝わる土台づくりと計測設計まで対応します。',
			en: 'I design responsive pages and inquiry paths to official LINE or email. I also set up Google Search Console, GA4, and structured data so search engines and AI systems can read the site correctly.',
		},
	},
	{
		id: 'mvp',
		title: {
			ja: '要件定義からの高速MVP・業務Webアプリ開発',
			en: 'Fast MVPs and business web apps from requirements',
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
		body: {
			ja: '開発チームの運営に加え、IT資産・権限管理・セキュリティ統制の実務経験を、進行と品質の土台として活かします。',
			en: 'I bring hands-on experience running development teams and managing IT assets, access, and security controls.',
		},
	},
];

export type CaseStudy = {
	id: 'recruit' | 'resale' | 'lp' | 'ict';
	title: Record<Locale, string>;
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
		problem: {
			ja: '求職者と求人の情報が分かれ、選考の進み具合を関係者が同じ目線で追いにくい状態でした。',
			en: 'Candidate and job data lived apart, so stakeholders could not follow hiring progress from the same view.',
		},
		role: {
			ja: '一覧と進捗管理の画面設計・開発、およびプロダクト推進を担当しました。',
			en: 'I designed and built list and progress screens, and drove product delivery.',
		},
		outcome: {
			ja: '求職者・求人・選考状況を一覧で確認できる管理画面として、日常業務で使えるところまで整えました。',
			en: 'The result was an admin view where candidates, jobs, and hiring status could be checked in daily work.',
		},
		mockLabel: {
			ja: '求職者・求人の一覧と進捗管理画面の匿名モック',
			en: 'Anonymized mock of candidate, job, and progress screens',
		},
	},
	{
		id: 'resale',
		title: {
			ja: 'チケット二次流通・リセール業務の管理システム設計・開発・保守',
			en: 'Design, development, and maintenance of a ticket resale operations system',
		},
		problem: {
			ja: '出品、在庫、精算の状況が担当者ごとに分散し、確認と引き継ぎに手間がかかっていました。',
			en: 'Listing, inventory, and settlement status were split across people, which slowed checks and handovers.',
		},
		role: {
			ja: '出品・在庫・精算を扱う管理システムの設計、開発、保守を担当しました。',
			en: 'I designed, built, and maintained the admin system for listings, inventory, and settlement.',
		},
		outcome: {
			ja: '業務の流れに沿って状況を追える管理画面として、運用と改修を継続できる状態にしました。',
			en: 'The system made it possible to follow the workflow and keep operating and improving it.',
		},
		mockLabel: {
			ja: '出品・在庫・精算管理画面の匿名モック',
			en: 'Anonymized mock of listing, inventory, and settlement screens',
		},
	},
	{
		id: 'lp',
		title: {
			ja: 'コーポレートサイト・LP制作と計測・LINE相談導線の設計',
			en: 'Corporate site and landing page production, measurement, and LINE inquiry flow',
		},
		problem: {
			ja: 'サイトを公開しても、問い合わせまでの導線と、検索・計測の土台が揃っていない状態でした。',
			en: 'The site could be published, but inquiry paths and the search/measurement foundation were incomplete.',
		},
		role: {
			ja: 'LP構成、Search Console / GA4 の計測、公式LINEへの相談導線の設計と実装を担当しました。',
			en: 'I designed and implemented the page structure, Search Console / GA4 measurement, and the official LINE inquiry path.',
		},
		outcome: {
			ja: '訪問者が内容を読み、相談まで進める導線と、計測できる土台を整えました。',
			en: 'Visitors could read the offer and reach an inquiry path, with measurement in place.',
		},
		mockLabel: {
			ja: 'LP構成・計測・公式LINE導線の匿名モック',
			en: 'Anonymized mock of landing page structure, measurement, and LINE inquiry flow',
		},
	},
	{
		id: 'ict',
		title: {
			ja: '社内ICT管理・セキュリティガバナンス・開発組織運営',
			en: 'Internal ICT management, security governance, and development operations',
		},
		problem: {
			ja: 'IT資産や権限の所在が台帳と運用で揃っておらず、開発組織の進行も属人化しやすい状態でした。',
			en: 'IT assets and access were not aligned in ledgers and operations, and delivery depended too much on individuals.',
		},
		role: {
			ja: 'IT資産・権限管理の台帳整備、運用フロー、開発組織の運営を担当しました。',
			en: 'I maintained IT asset and access ledgers, operating flows, and development-team operations.',
		},
		outcome: {
			ja: '誰が何を使えるかを確認できる台帳と、申請から権限変更までの運用の型を整えました。',
			en: 'The result was a ledger of who can use what, plus a repeatable flow from request to access change.',
		},
		mockLabel: {
			ja: 'IT資産・権限管理台帳と運用フローの匿名モック',
			en: 'Anonymized mock of IT asset, access ledger, and operating flow',
		},
	},
];

export type ProcessStep = {
	id: string;
	title: Record<Locale, string>;
	body: Record<Locale, string>;
};

export const PROCESS_STEPS: readonly ProcessStep[] = [
	{
		id: 'hearing',
		title: { ja: 'ヒアリング', en: 'Hearing' },
		body: {
			ja: '業務の目的、制約、関係者を伺います。',
			en: 'I ask about the business goal, constraints, and stakeholders.',
		},
	},
	{
		id: 'scope',
		title: { ja: '範囲の切り分け', en: 'Scope split' },
		body: {
			ja: '「今やる／後回し／やらない」を整理します。',
			en: 'I sort the work into do now, later, or not at all.',
		},
	},
	{
		id: 'mock',
		title: { ja: '動くモックで合意', en: 'Agree on a working mock' },
		body: {
			ja: '触れる試作品で、画面と業務の認識を合わせます。',
			en: 'We align on screens and workflow with a mock you can click through.',
		},
	},
	{
		id: 'build',
		title: { ja: '実装・検証', en: 'Build and verify' },
		body: {
			ja: '合意した範囲を実装し、動作を確認します。',
			en: 'I implement the agreed scope and verify that it works.',
		},
	},
	{
		id: 'launch',
		title: { ja: '公開・保守', en: 'Launch and maintain' },
		body: {
			ja: '公開後の計測と、必要な改修に対応します。',
			en: 'After launch I support measurement and necessary updates.',
		},
	},
];
