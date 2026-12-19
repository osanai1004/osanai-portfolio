import astro from '../../public/icons/astro.svg?raw';
import nextdotjs from '../../public/icons/nextdotjs.svg?raw';
import react from '../../public/icons/react.svg?raw';
import typescript from '../../public/icons/typescript.svg?raw';
import tailwindcss from '../../public/icons/tailwindcss.svg?raw';
import nodedotjs from '../../public/icons/nodedotjs.svg?raw';
import vercel from '../../public/icons/vercel.svg?raw';
import cloudflare from '../../public/icons/cloudflare.svg?raw';
import amazonwebservices from '../../public/icons/amazonwebservices.svg?raw';
import postgresql from '../../public/icons/postgresql.svg?raw';
import mysql from '../../public/icons/mysql.svg?raw';
import api from '../../public/icons/api.svg?raw';
import googlesearchconsole from '../../public/icons/googlesearchconsole.svg?raw';
import googleanalytics from '../../public/icons/googleanalytics.svg?raw';
import line from '../../public/icons/line.svg?raw';
import github from '../../public/icons/github.svg?raw';

export type TechIconId =
	| 'astro'
	| 'nextdotjs'
	| 'react'
	| 'typescript'
	| 'tailwindcss'
	| 'nodedotjs'
	| 'vercel'
	| 'cloudflare'
	| 'amazonwebservices'
	| 'postgresql'
	| 'mysql'
	| 'api'
	| 'googlesearchconsole'
	| 'googleanalytics'
	| 'line'
	| 'github';

const ICONS: Record<TechIconId, string> = {
	astro,
	nextdotjs,
	react,
	typescript,
	tailwindcss,
	nodedotjs,
	vercel,
	cloudflare,
	amazonwebservices,
	postgresql,
	mysql,
	api,
	googlesearchconsole,
	googleanalytics,
	line,
	github,
};

/** 公式ブランドカラー。単色ロゴはテーマ追従のため currentColor にする */
const BRAND_FILL: Record<TechIconId, string> = {
	astro: '#BC52EE',
	nextdotjs: 'currentColor',
	react: '#61DAFB',
	typescript: '#3178C6',
	tailwindcss: '#06B6D4',
	nodedotjs: '#5FA04E',
	vercel: 'currentColor',
	cloudflare: '#F38020',
	amazonwebservices: '#FF9900',
	postgresql: '#4169E1',
	mysql: '#4479A1',
	api: '#1D4ED8',
	googlesearchconsole: '#458CF5',
	googleanalytics: '#E37400',
	line: '#06C755',
	github: 'currentColor',
};

export function loadTechIcon(id: TechIconId): string {
	return ICONS[id]
		.replace(/<title>[\s\S]*?<\/title>/, '')
		.replace('<svg ', `<svg fill="${BRAND_FILL[id]}" aria-hidden="true" focusable="false" `);
}
