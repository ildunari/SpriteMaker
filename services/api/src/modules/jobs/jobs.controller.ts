import { Controller, Get, Param } from '@nestjs/common';
import { JobsService } from './jobs.service';

@Controller('api/jobs')
export class JobsController {
	constructor(private readonly jobs: JobsService) {}

	@Get(':jobId')
	get(@Param('jobId') jobId: string) {
		return this.jobs.get(jobId);
	}
}
