/** リード文を句点・読点の直後で文節に分ける */
export function splitLeadPhrases(text: string): string[] {
	const parts = text
		.split(/(?<=[、。])/u)
		.map((part) => part.trim())
		.filter(Boolean);
	return parts.length > 0 ? parts : [text];
}
