export interface DirectorOutput {
	brief: any;
	style_dna: any;
	sheet_plan: any;
	negative: string[];
	seed_base: number;
}

export function parseDirectorJson(text: string): DirectorOutput {
	try {
		const data = JSON.parse(text);
		return {
			brief: data.brief ?? {},
			style_dna: data.style_dna ?? {},
			sheet_plan: data.sheet_plan ?? {},
			negative: Array.isArray(data.negative) ? data.negative : [],
			seed_base: Number.isFinite(data.seed_base) ? data.seed_base : 0,
		};
	} catch {
		return { brief: {}, style_dna: {}, sheet_plan: {}, negative: [], seed_base: 0 };
	}
}
