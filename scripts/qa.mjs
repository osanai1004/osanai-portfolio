#!/usr/bin/env node
/**
 * ビルド後 HTML のリンク・CTA・主要外部URLを機械検証する。
 * 画面内モック（.mock）と推進図（.gov）の擬似UIは実導線と分けて報告する。
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

const EXPECTED = {
	lineUrl: 'https://line.me/R/ti/p/@631ybpaf',
	email: 't.osanai.business@gmail.com',
	mailto: 'mailto:t.osanai.business@gmail.com',
};

const ROUTES = [
	{ route: '/', file: 'index.html' },
	{ route: '/ja/', file: 'ja/index.html' },
	{ route: '/en/', file: 'en/index.html' },
];

const PLACEHOLDER_RE =
	/(example\.com|placeholder|your[-_]?line|changeme|todo|fixme|xxx+|PUBLIC_[A-Z0-9_]+|import\.meta\.env|process\.env|lin\.ee\/?$|line\.me\/R\/ti\/p\/?$|href=["']#["'])/i;

/** 実績モックと推進図。ヒーローの支援領域マップは実ページUIなので含めない */
const MOCK_ANCESTOR_RE = /\b(mock|gov)\b/;

function readSiteConstants() {
	const src = readFileSync(join(ROOT, 'src/lib/site.ts'), 'utf8');
	const pick = (key) => {
		const match = src.match(new RegExp(`${key}:\\s*'([^']+)'`));
		if (!match) throw new Error(`src/lib/site.ts に ${key} がありません`);
		return match[1];
	};
	return {
		lineUrl: pick('lineUrl'),
		lineId: pick('lineId'),
		email: pick('email'),
		githubUrl: pick('githubUrl'),
	};
}

function walkHtml(dir, acc = []) {
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (statSync(full).isDirectory()) walkHtml(full, acc);
		else if (name.endsWith('.html')) acc.push(full);
	}
	return acc;
}

function attr(tag, name) {
	const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
	if (!match) return null;
	return match[2] ?? match[3] ?? match[4] ?? '';
}

function hasAttr(tag, name) {
	return new RegExp(`\\b${name}(\\s*=|\\s|>|/)`, 'i').test(tag);
}

function stripTags(html) {
	return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function findMatchingClose(html, start, tagName) {
	const openRe = new RegExp(`<${tagName}\\b[^>]*>`, 'ig');
	const closeRe = new RegExp(`</${tagName}\\s*>`, 'ig');
	let depth = 1;
	let i = start;
	while (i < html.length && depth > 0) {
		openRe.lastIndex = i;
		closeRe.lastIndex = i;
		const nextOpen = openRe.exec(html);
		const nextClose = closeRe.exec(html);
		if (!nextClose) return html.length;
		if (nextOpen && nextOpen.index < nextClose.index) {
			depth += 1;
			i = nextOpen.index + nextOpen[0].length;
		} else {
			depth -= 1;
			i = nextClose.index + nextClose[0].length;
			if (depth === 0) return nextClose.index;
		}
	}
	return html.length;
}

function collectIds(html) {
	const ids = new Set();
	for (const match of html.matchAll(/\sid\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
		ids.add(match[2] ?? match[3]);
	}
	return ids;
}

function classList(tag) {
	return (attr(tag, 'class') || '').split(/\s+/).filter(Boolean);
}

function isMockContext(stack) {
	return stack.some((entry) => MOCK_ANCESTOR_RE.test(entry.classes.join(' ')) || entry.mock);
}

function parseInteractive(html) {
	const items = [];
	const stack = [];
	const tokenRe = /<\/?([a-zA-Z0-9:-]+)(\s[^>]*)?>/g;
	let match;
	while ((match = tokenRe.exec(html))) {
		const raw = match[0];
		const tagName = match[1].toLowerCase();
		const closing = raw.startsWith('</');
		const selfClosing = /\/>$/.test(raw) || ['img', 'br', 'hr', 'meta', 'link', 'input', 'source'].includes(tagName);

		if (closing) {
			for (let i = stack.length - 1; i >= 0; i -= 1) {
				if (stack[i].tag === tagName) {
					stack.length = i;
					break;
				}
			}
			continue;
		}

		const classes = classList(raw);
		const mock =
			classes.includes('mock') ||
			classes.includes('gov') ||
			classes.includes('mock-lp-cta') ||
			classes.includes('mock-lp-card') ||
			classes.includes('mock-search');
		const entry = { tag: tagName, classes, mock };
		if (!selfClosing) stack.push(entry);

		if (tagName !== 'a' && tagName !== 'button') continue;

		const innerStart = match.index + raw.length;
		const innerEnd = selfClosing ? innerStart : findMatchingClose(html, innerStart, tagName);
		const text = stripTags(html.slice(innerStart, innerEnd)).slice(0, 80);
		const href = tagName === 'a' ? attr(raw, 'href') : null;
		items.push({
			kind: tagName,
			href,
			text,
			classes,
			disabled: hasAttr(raw, 'disabled') || attr(raw, 'aria-disabled') === 'true',
			target: attr(raw, 'target'),
			rel: attr(raw, 'rel'),
			mock: isMockContext(stack) || mock,
			raw,
		});
	}
	return items;
}

function localTargetExists(href) {
	const clean = href.split('#')[0].split('?')[0];
	if (!clean || clean === '/') return existsSync(join(DIST, 'index.html'));
	const rel = clean.replace(/^\//, '');
	const candidates = [
		join(DIST, rel),
		join(DIST, rel, 'index.html'),
		join(DIST, `${rel}.html`),
	];
	return candidates.some((path) => existsSync(path));
}

function checkInlineScripts(html, file, issues) {
	const scripts = html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) || [];
	for (const script of scripts) {
		const open = script.match(/<script\b[^>]*>/i)?.[0] || '';
		const body = script.replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '').trim();
		if (!/\ssrc\s*=/.test(open) && body) {
			issues.push(`${file}: インライン <script> があります`);
		}
		if (/\ssrc\s*=/.test(open) && body) {
			issues.push(`${file}: src 付き script にインライン本体があります`);
		}
	}
}

function checkAssets(html, file, issues) {
	const urls = [];
	for (const match of html.matchAll(/\s(?:src|href)\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
		urls.push(match[2] ?? match[3]);
	}
	for (const url of urls) {
		if (!url.startsWith('/') || url.startsWith('//')) continue;
		if (url.startsWith('/ja/') || url.startsWith('/en/') || url === '/' || url.startsWith('/#')) continue;
		const path = url.split('#')[0].split('?')[0];
		if (!path || path.endsWith('/')) continue;
		const disk = join(DIST, path.replace(/^\//, ''));
		if (!existsSync(disk)) issues.push(`${file}: 同一オリジン資産が見つかりません: ${url}`);
	}
}

function main() {
	if (!existsSync(DIST)) {
		console.error('dist/ がありません。先に npm run build を実行してください。');
		process.exit(1);
	}

	const site = readSiteConstants();
	const issues = [];
	const report = {
		site,
		expected: EXPECTED,
		routes: [],
	};

	if (site.lineUrl !== EXPECTED.lineUrl) {
		issues.push(`site.ts の lineUrl が期待値と違います: ${site.lineUrl}`);
	}
	if (site.lineId !== '@631ybpaf') {
		issues.push(`site.ts の lineId が期待値と違います: ${site.lineId}`);
	}
	if (site.email !== EXPECTED.email) {
		issues.push(`site.ts の email が期待値と違います: ${site.email}`);
	}

	for (const htmlFile of walkHtml(DIST)) {
		const html = readFileSync(htmlFile, 'utf8');
		const rel = relative(DIST, htmlFile);
		checkInlineScripts(html, rel, issues);
	}

	for (const route of ROUTES) {
		const filePath = join(DIST, route.file);
		if (!existsSync(filePath)) {
			issues.push(`${route.route}: ${route.file} がありません`);
			continue;
		}
		const html = readFileSync(filePath, 'utf8');
		const ids = collectIds(html);
		const items = parseInteractive(html);
		const realLinks = items.filter((item) => item.kind === 'a' && !item.mock);
		const mockLinks = items.filter((item) => item.kind === 'a' && item.mock);
		const realButtons = items.filter((item) => item.kind === 'button' && !item.mock);
		const mockButtons = items.filter((item) => item.kind === 'button' && item.mock);
		const lineLinks = realLinks.filter((item) => (item.href || '').includes('line.me') || (item.href || '').includes('lin.ee'));
		const mailLinks = realLinks.filter((item) => (item.href || '').startsWith('mailto:'));
		const mockCtas = [...html.matchAll(/<span\b[^>]*class="[^"]*mock-lp-cta[^"]*"[^>]*>([\s\S]*?)<\/span>/gi)].map(
			(match) => stripTags(match[1]),
		);

		checkAssets(html, route.file, issues);

		if (PLACEHOLDER_RE.test(html) && /href=["']#["']/.test(html)) {
			issues.push(`${route.route}: href="#" があります`);
		}

		for (const item of items) {
			const loc = `${route.route} <${item.kind}> "${item.text || '(no text)'}"`;
			if (item.disabled) issues.push(`${loc}: disabled のままです`);

			if (item.kind !== 'a') continue;
			const href = item.href;
			if (href == null) {
				issues.push(`${loc}: href がありません`);
				continue;
			}
			if (href.trim() === '') issues.push(`${loc}: href が空です`);
			if (href === '#') issues.push(`${loc}: href="#" です`);
			if (/^(javascript:|data:)/i.test(href)) issues.push(`${loc}: 危険な href です (${href})`);
			if (PLACEHOLDER_RE.test(href) || /undefined|null|\$\{/.test(href)) {
				issues.push(`${loc}: プレースホルダーまたは未解決値です (${href})`);
			}

			if (href.startsWith('#')) {
				const id = href.slice(1);
				if (!id) issues.push(`${loc}: 空アンカーです`);
				else if (!ids.has(id)) issues.push(`${loc}: ページ内アンカー切れです (${href})`);
			} else if (href.startsWith('/')) {
				const [path, hash] = href.split('#');
				if (!localTargetExists(path || '/')) issues.push(`${loc}: 内部リンク切れです (${href})`);
				if (hash) {
					const targetFile =
						path === '/' || path === ''
							? join(DIST, 'index.html')
							: existsSync(join(DIST, path.replace(/^\//, ''), 'index.html'))
								? join(DIST, path.replace(/^\//, ''), 'index.html')
								: join(DIST, `${path.replace(/^\//, '')}.html`);
					if (existsSync(targetFile)) {
						const targetIds = collectIds(readFileSync(targetFile, 'utf8'));
						if (!targetIds.has(hash)) issues.push(`${loc}: 遷移先アンカー切れです (${href})`);
					}
				}
			}

			if (!item.mock && (href === site.lineUrl || href.includes('line.me') || href.includes('lin.ee'))) {
				if (href !== EXPECTED.lineUrl) issues.push(`${loc}: 公式LINE URL が期待値と違います (${href})`);
				if (item.target !== '_blank') issues.push(`${loc}: 公式LINE に target="_blank" がありません`);
				if (!/\bnoopener\b/.test(item.rel || '') || !/\bnoreferrer\b/.test(item.rel || '')) {
					issues.push(`${loc}: 公式LINE に rel="noopener noreferrer" がありません`);
				}
			}

			if (!item.mock && href.startsWith('mailto:') && href !== EXPECTED.mailto) {
				issues.push(`${loc}: mailto が期待値と違います (${href})`);
			}
		}

		if (route.route === '/ja/' || route.route === '/en/') {
			if (lineLinks.length === 0) issues.push(`${route.route}: 公式LINE への実リンクがありません`);
			if (mailLinks.length === 0) issues.push(`${route.route}: mailto の実リンクがありません`);
			for (const link of lineLinks) {
				if (link.href !== EXPECTED.lineUrl) {
					issues.push(`${route.route}: 実LINEリンクが期待URLと不一致 (${link.href})`);
				}
			}
			for (const link of mailLinks) {
				if (link.href !== EXPECTED.mailto) {
					issues.push(`${route.route}: 実mailtoが期待値と不一致 (${link.href})`);
				}
			}
			if (!html.includes(`href="${EXPECTED.lineUrl}"`)) {
				issues.push(`${route.route}: HTML に公式LINE URL がありません`);
			}
			if (!html.includes(`href="${EXPECTED.mailto}"`)) {
				issues.push(`${route.route}: HTML に mailto がありません`);
			}
		}

		if (route.route === '/') {
			const ja = realLinks.find((item) => item.href === '/ja/');
			if (!ja) issues.push('/: /ja/ へのリンクがありません');
		}

		report.routes.push({
			route: route.route,
			anchors: realLinks.length,
			mockAnchors: mockLinks.length,
			buttons: realButtons.length,
			mockButtons: mockButtons.length,
			ids: [...ids],
			realHrefs: realLinks.map((item) => ({ text: item.text, href: item.href, mock: false })),
			lineHrefs: lineLinks.map((item) => ({ text: item.text, href: item.href, target: item.target, rel: item.rel })),
			mailtoHrefs: mailLinks.map((item) => ({ text: item.text, href: item.href })),
			mockDecorativeCtas: mockCtas,
			mockInteractiveButtons: mockButtons.map((item) => item.text),
		});
	}

	console.log('=== Web QA Gate: link / CTA / contact URL ===');
	console.log(`公式LINE: ${EXPECTED.lineUrl}`);
	console.log(`mailto: ${EXPECTED.mailto}`);
	console.log(`site.ts lineUrl: ${site.lineUrl}`);
	console.log(`site.ts email: ${site.email}`);
	console.log('');

	let totalRealLinks = 0;
	let totalButtons = 0;
	for (const route of report.routes) {
		totalRealLinks += route.anchors;
		totalButtons += route.buttons + route.mockButtons;
		console.log(`## ${route.route}`);
		console.log(`実リンク数: ${route.anchors}`);
		console.log(`実ボタン数: ${route.buttons}`);
		console.log(`モック内リンク数: ${route.mockAnchors}`);
		console.log(`モック内ボタン数: ${route.mockButtons}`);
		console.log('主要リンク:');
		for (const link of route.lineHrefs) {
			console.log(`  LINE  ${link.href}  (${link.text})`);
		}
		for (const link of route.mailtoHrefs) {
			console.log(`  MAIL  ${link.href}  (${link.text})`);
		}
		console.log('実 href 一覧:');
		for (const link of route.realHrefs) {
			console.log(`  ${link.href}  (${link.text})`);
		}
		if (route.mockDecorativeCtas.length) {
			console.log('モック内の擬似CTA（非リンク装飾）:');
			for (const text of route.mockDecorativeCtas) console.log(`  span.mock-lp-cta  "${text}"`);
		}
		if (route.mockInteractiveButtons.length) {
			console.log('モック／図解内の操作用ボタン（実相談導線ではない）:');
			for (const text of route.mockInteractiveButtons) console.log(`  button  "${text}"`);
		}
		console.log('');
	}

	console.log(`検査した実リンク総数: ${totalRealLinks}`);
	console.log(`検査したボタン総数: ${totalButtons}`);
	console.log(`問題件数: ${issues.length}`);

	if (issues.length) {
		console.error('\nQA FAILED');
		for (const issue of issues) console.error(`- ${issue}`);
		process.exit(1);
	}

	console.log('\nQA PASSED: 空href / href="#" / プレースホルダー / アンカー切れ / 主要URL不一致は 0 件');
}

main();
