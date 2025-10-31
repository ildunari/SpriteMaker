import { Injectable } from '@nestjs/common';
import { getJob } from '../generate/job-store';

@Injectable()
export class JobsService {
	async get(jobId: string) {
		const job = getJob(jobId);
		if (!job) return { jobId, status: 'missing', outputs: [] } as any;
		return job as any;
	}
}
