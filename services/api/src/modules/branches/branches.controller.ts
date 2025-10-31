import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BranchesService } from './branches.service';

@Controller('api/branches')
export class BranchesController {
	constructor(private readonly branches: BranchesService) {}

	@Post()
	create(@Body() body: any) {
		return this.branches.create(body);
	}

	@Get(':id')
	get(@Param('id') id: string) {
		return this.branches.get(id);
	}
}
