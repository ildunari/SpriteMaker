export type Candidate = { id: string; score: number; imageData?: string };
export type Job = { id: string; status: 'queued' | 'done' | 'failed'; outputs: Candidate[]; chosenIndex?: number | null };

const jobs = new Map<string, Job>();

export function createJob(outputs: Candidate[]): Job {
	const id = `job_${Math.random().toString(36).slice(2, 10)}`;
	const job: Job = { id, status: 'done', outputs, chosenIndex: null };
	jobs.set(id, job);
	return job;
}

export function getJob(id: string): Job | undefined {
	return jobs.get(id);
}

export function selectCandidate(jobId: string, index: number): Job | undefined {
	const job = jobs.get(jobId);
	if (!job) return undefined;
	job.chosenIndex = index;
	return job;
}
