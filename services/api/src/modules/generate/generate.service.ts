import { Injectable } from '@nestjs/common';
import { createJob, selectCandidate } from './job-store';
import { EvaluatorService } from './evaluator.service';

@Injectable()
export class GenerateService {
	constructor(private readonly evaluator: EvaluatorService) {}
	async enqueueFrame(body: any) {
		// Vertical slice: create a completed job with 5 placeholder candidates
		const makeCandidate = (i: number) => ({
			id: `cand_${i}`,
			// 1x1 PNG transparent pixel
			imageData:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAuMBgQ6Z2jQAAAAASUVORK5CYII=',
		});
		const raw = [0, 1, 2, 3, 4].map(makeCandidate);
		const scores = await this.evaluator.evaluate(
			raw.map((r) => ({ id: r.id, imageData: r.imageData })),
			`${body?.characterId}:${body?.anim}:${body?.direction}:${body?.frameIndex}`,
		);
		const outputs = raw.map((r) => ({
			...r,
			score: scores.find((s) => s.id === r.id)?.finalScore ?? 0.5,
		}));
		const job = createJob(outputs);
		return { jobId: job.id };
	}

	async select(body: any) {
		const { jobId, index } = body || {};
		const job = selectCandidate(jobId, Number(index));
		return { ok: Boolean(job), job };
	}
}
