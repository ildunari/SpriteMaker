import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { toGodotSpriteFrames } from '../../sheets/exporters/godot';
import { SheetsService } from './sheets.service';

@Controller('api/sheets')
export class SheetsController {
	constructor(private readonly sheets: SheetsService) {}

	@Post('build')
	build(@Body() body: any) {
		return this.sheets.build(body);
	}

	@Get(':id')
	get(@Param('id') id: string) {
		return this.sheets.get(id);
	}

	@Post('export/godot')
	exportGodot(@Body() body: any) {
		const { manifest } = body || {};
		return { json: toGodotSpriteFrames(manifest) };
	}
}
