import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';

@Controller('api/projects')
export class ProjectsController {
	constructor(private readonly projects: ProjectsService) {}

	@Post()
	create(@Body() body: any) {
		return this.projects.create(body);
	}

	@Get(':id')
	get(@Param('id') id: string) {
		return this.projects.get(id);
	}
}
