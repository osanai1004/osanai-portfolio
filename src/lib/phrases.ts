import type { Locale } from './site';

/** リード文を句点・読点の直後で文節に分ける */
export function splitLeadPhrases(text: string): string[] {
	const parts = text
		.split(/(?<=[、。])/u)
		.map((part) => part.trim())
		.filter(Boolean);
	return parts.length > 0 ? parts : [text];
}

/** 見出しの並列区切り。日本語は中黒、英語はカンマ */
export function listSeparator(locale: Locale): string {
	return locale === 'ja' ? '・' : ', ';
}
