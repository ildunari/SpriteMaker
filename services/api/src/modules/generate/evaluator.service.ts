import { Injectable } from '@nestjs/common';

export type EvalCandidate = { id: string; imageData?: string };
export type EvalResult = { id: string; llmScore: number; heuristicScore: number; finalScore: number };

function djb2(input: string): number {
	let hash = 5381;
	for (let i = 0; i < input.length; i++) {
		hash = (hash * 33) ^ input.charCodeAt(i);
	}
	return Math.abs(hash >>> 0) / 0xffffffff;
}

@Injectable()
export class EvaluatorService {
	async evaluate(candidates: EvalCandidate[], contextKey: string): Promise<EvalResult[]> {
		const useMock = process.env.MOCK_AI !== '0';
		const baseSeed = djb2(contextKey);
		return candidates.map((c, idx) => {
			const heuristic = this.computeHeuristics(c, baseSeed + idx * 0.013);
			const llm = useMock ? 0.6 + (idx % 3) * 0.05 : 0.5; // placeholder; upgrade to real LLM vision later
			const finalScore = 0.6 * llm + 0.4 * heuristic;
			return { id: c.id, llmScore: llm, heuristicScore: heuristic, finalScore: Number(finalScore.toFixed(3)) };
		});
	}

	private computeHeuristics(c: EvalCandidate, seed: number): number {
		// Placeholder deterministic scoring (0..1) based on id and seed
		const h = djb2((c.id ?? '') + ':' + seed.toFixed(3));
		return Number((0.3 + 0.7 * h).toFixed(3));
	}
}
