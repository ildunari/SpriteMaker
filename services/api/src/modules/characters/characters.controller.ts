import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CharactersService } from './characters.service';

@Controller('api/characters')
export class CharactersController {
	constructor(private readonly characters: CharactersService) {}

	@Post()
	create(@Body() body: any) {
		return this.characters.create(body);
	}

	@Get(':id')
	get(@Param('id') id: string) {
		return this.characters.get(id);
	}

	@Post(':id/plan')
	plan(@Param('id') id: string, @Body() body: any) {
		return this.characters.plan(id, body);
	}
}
