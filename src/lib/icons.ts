import astro from '../../public/icons/astro.svg?raw';
import nextdotjs from '../../public/icons/nextdotjs.svg?raw';
import react from '../../public/icons/react.svg?raw';
import typescript from '../../public/icons/typescript.svg?raw';
import nodedotjs from '../../public/icons/nodedotjs.svg?raw';
import vercel from '../../public/icons/vercel.svg?raw';
import cloudflare from '../../public/icons/cloudflare.svg?raw';
import amazonwebservices from '../../public/icons/amazonwebservices.svg?raw';
import postgresql from '../../public/icons/postgresql.svg?raw';
import googlesearchconsole from '../../public/icons/googlesearchconsole.svg?raw';
import googleanalytics from '../../public/icons/googleanalytics.svg?raw';
import line from '../../public/icons/line.svg?raw';
import github from '../../public/icons/github.svg?raw';

export type TechIconId =
	| 'astro'
	| 'nextdotjs'
	| 'react'
	| 'typescript'
	| 'nodedotjs'
	| 'vercel'
	| 'cloudflare'
	| 'amazonwebservices'
	| 'postgresql'
	| 'googlesearchconsole'
	| 'googleanalytics'
	| 'line'
	| 'github';

const ICONS: Record<TechIconId, string> = {
	astro,
	nextdotjs,
	react,
	typescript,
	nodedotjs,
	vercel,
	cloudflare,
	amazonwebservices,
	postgresql,
	googlesearchconsole,
	googleanalytics,
	line,
	github,
};

/** ビルド時に公式 SVG を取り込み、テーマ追従できるよう currentColor 化する */
export function loadTechIcon(id: TechIconId): string {
	return ICONS[id]
		.replace(/<title>[\s\S]*?<\/title>/, '')
		.replace('<svg ', '<svg fill="currentColor" aria-hidden="true" focusable="false" ');
}
