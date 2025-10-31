import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
	async create(body: any) {
		return { id: 'proj_stub', ...body };
	}

	async get(id: string) {
		return { id, name: 'Project', art_mode: 'pixel' };
	}
}
