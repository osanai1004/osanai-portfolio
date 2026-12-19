import type { Locale } from './site';
import type { TechIconId } from './icons';

export type CareerItem = {
	period: Record<Locale, string>;
	title: Record<Locale, string>;
	titleParts: Record<Locale, readonly string[]>;
	desc: Record<Locale, string>;
};

/** 経歴。役割の流れを書く */
export const CAREER: readonly CareerItem[] = [
	{
		period: { ja: '〜2025', en: 'Until 2025' },
		title: { ja: '法人営業 7年', en: '7 years in B2B sales' },
		titleParts: { ja: ['法人営業 7年'], en: ['7 years in B2B sales'] },
		desc: {
			ja: '経営者・役職者との商談を中心に、相手が何を見て判断するかを起点に要件をすり合わせてきました。',
			en: 'Worked mainly with executives and decision-makers, aligning requirements around how they actually decide.',
		},
	},
	{
		period: { ja: '2025', en: '2025' },
		title: { ja: '開発・プロダクト推進へ', en: 'Moved into development and product work' },
		titleParts: {
			ja: ['開発・プロダクト推進へ'],
			en: ['Moved into development', 'and product work'],
		},
		desc: {
			ja: '曖昧な要望を、作る範囲と仕様に落とし、実装と検証まで担う仕事へ移りました。',
			en: 'Shifted to turning ambiguous requests into scoped specs, then implementing and verifying them.',
		},
	},
	{
		period: { ja: '現在', en: 'Now' },
		title: {
			ja: '開発組織のリード・プロダクト推進・社内ICT統括',
			en: 'Development leadership, product delivery, and internal ICT',
		},
		titleParts: {
			ja: ['開発組織のリード', 'プロダクト推進', '社内ICT統括'],
			en: ['Development leadership', 'product delivery', 'internal ICT'],
		},
		desc: {
			ja: '大手企業グループのテック事業会社で開発の進行、プロダクトの推進、社内ICTとセキュリティ統制を担当しながら、個人でも受託しています。',
			en: 'At a tech company within a major enterprise group I lead development, product delivery, and internal ICT, and also take on independent client work.',
		},
	},
];

export type StrengthItem = {
	id: string;
	title: Record<Locale, string>;
	titleParts: Record<Locale, readonly string[]>;
	body: Record<Locale, string>;
};

export const STRENGTHS: readonly StrengthItem[] = [
	{
		id: 'align',
		title: { ja: '要件のすり合わせ', en: 'Requirement alignment' },
		titleParts: { ja: ['要件のすり合わせ'], en: ['Requirement alignment'] },
		body: {
			ja: '営業7年の経験を活かし、判断基準と優先順位から作る範囲を決めます。',
			en: 'I use seven years in sales to set scope from decision criteria and priorities.',
		},
	},
	{
		id: 'prototype',
		title: { ja: '動く試作品で確認', en: 'Confirm with a working prototype' },
		titleParts: {
			ja: ['動く試作品で確認'],
			en: ['Confirm with a working prototype'],
		},
		body: {
			ja: '画面案だけで終わらせず、触れるWebの試作品で認識を合わせてから実装します。',
			en: 'I align on a working web prototype you can click through before full implementation.',
		},
	},
	{
		id: 'operate',
		title: { ja: '公開後まで見る', en: 'Stay through operations' },
		titleParts: { ja: ['公開後まで見る'], en: ['Stay through operations'] },
		body: {
			ja: '計測・権限・保守まで含め、公開して終わりにしない進め方を取ります。',
			en: 'I include measurement, access, and maintenance so launch is not the end of the work.',
		},
	},
];

export type TechItem = {
	id: TechIconId;
	label: Record<Locale, string>;
	href?: string;
};

export type TechGroup = {
	id: string;
	title: Record<Locale, string>;
	items: readonly TechItem[];
	pair?: readonly [TechItem, TechItem];
	afterPair?: readonly TechItem[];
};

export const TECH_GROUPS: readonly TechGroup[] = [
	{
		id: 'frontend',
		title: { ja: 'フロントエンド', en: 'Frontend' },
		items: [
			{ id: 'typescript', label: { ja: 'TypeScript', en: 'TypeScript' } },
			{ id: 'react', label: { ja: 'React', en: 'React' } },
			{ id: 'nextdotjs', label: { ja: 'Next.js', en: 'Next.js' } },
			{ id: 'astro', label: { ja: 'Astro', en: 'Astro' } },
			{ id: 'tailwindcss', label: { ja: 'Tailwind CSS', en: 'Tailwind CSS' } },
		],
	},
	{
		id: 'backend',
		title: { ja: 'バックエンド・DB', en: 'Backend and DB' },
		items: [
			{ id: 'php', label: { ja: 'PHP', en: 'PHP' } },
			{ id: 'laravel', label: { ja: 'Laravel', en: 'Laravel' } },
			{ id: 'nodedotjs', label: { ja: 'Node.js', en: 'Node.js' } },
			{ id: 'supabase', label: { ja: 'Supabase', en: 'Supabase' } },
		],
		pair: [
			{ id: 'postgresql', label: { ja: 'PostgreSQL', en: 'PostgreSQL' } },
			{ id: 'mysql', label: { ja: 'MySQL', en: 'MySQL' } },
		],
		afterPair: [{ id: 'api', label: { ja: 'REST API', en: 'REST API' } }],
	},
	{
		id: 'infra',
		title: { ja: 'インフラ・CI/CD・開発', en: 'Infrastructure, CI/CD, and development' },
		items: [
			{ id: 'amazonwebservices', label: { ja: 'AWS', en: 'AWS' } },
			{ id: 'docker', label: { ja: 'Docker', en: 'Docker' } },
			{ id: 'vercel', label: { ja: 'Vercel', en: 'Vercel' } },
			{ id: 'cloudflare', label: { ja: 'Cloudflare', en: 'Cloudflare' } },
			{ id: 'github', label: { ja: 'GitHub', en: 'GitHub' }, href: 'github' },
			{ id: 'githubactions', label: { ja: 'GitHub Actions', en: 'GitHub Actions' } },
			{ id: 'cursor', label: { ja: 'Cursor', en: 'Cursor' } },
		],
	},
	{
		id: 'measure',
		title: { ja: '計測・連携', en: 'Measurement and integrations' },
		items: [
			{ id: 'googlesearchconsole', label: { ja: 'Google Search Console', en: 'Google Search Console' } },
			{ id: 'googleanalytics', label: { ja: 'Google Analytics 4', en: 'Google Analytics 4' } },
			{ id: 'line', label: { ja: 'LINE Messaging API', en: 'LINE Messaging API' } },
		],
	},
];
