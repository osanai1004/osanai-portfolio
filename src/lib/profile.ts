import type { Locale } from './site';

export type CareerItem = {
	period: Record<Locale, string>;
	title: Record<Locale, string>;
	desc: Record<Locale, string>;
};

/** 経歴。社名・正式な役職名は出さず、役割の流れだけを書く */
export const CAREER: readonly CareerItem[] = [
	{
		period: { ja: '〜2025', en: 'Until 2025' },
		title: { ja: '法人営業 7年', en: '7 years in B2B sales' },
		desc: {
			ja: '経営者・役職者との商談を中心に、相手が何を見て判断するかを起点に要件をすり合わせてきました。',
			en: 'Worked mainly with executives and decision-makers, aligning requirements around how they actually decide.',
		},
	},
	{
		period: { ja: '2025', en: '2025' },
		title: { ja: '開発・プロダクト推進へ', en: 'Moved into development and product work' },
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
		desc: {
			ja: '事業会社で開発の進行、プロダクトの推進、社内ICTとセキュリティ統制を担当しながら、個人でも受託しています。',
			en: 'At an operating company I lead development, product delivery, and internal ICT, and also take on independent client work.',
		},
	},
];

/** 主な技術領域。控えめに列挙する */
export const TECH_AREAS: Record<Locale, readonly string[]> = {
	ja: [
		'Astro',
		'Next.js',
		'TypeScript',
		'Vercel',
		'Cloudflare',
		'AWS',
		'Google Search Console',
		'GA4',
		'構造化データ',
	],
	en: [
		'Astro',
		'Next.js',
		'TypeScript',
		'Vercel',
		'Cloudflare',
		'AWS',
		'Google Search Console',
		'GA4',
		'Structured data',
	],
};
