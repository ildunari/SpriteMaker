import { describe, it, expect } from 'vitest';
import { EvaluatorService } from './evaluator.service';

describe('EvaluatorService', () => {
	it('produces deterministic scores given same inputs', async () => {
		const svc = new EvaluatorService();
		const candidates = Array.from({ length: 5 }, (_, i) => ({ id: `cand_${i}` }));
		const a = await svc.evaluate(candidates, 'ctx:char:idle:N:0');
		const b = await svc.evaluate(candidates, 'ctx:char:idle:N:0');
		expect(a.map((r) => r.finalScore)).toEqual(b.map((r) => r.finalScore));
	});
});
