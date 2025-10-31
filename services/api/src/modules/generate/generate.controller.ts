import { Body, Controller, Post } from '@nestjs/common';
import { GenerateService } from './generate.service';

@Controller('api')
export class GenerateController {
	constructor(private readonly generate: GenerateService) {}

	@Post('generate/frame')
	generateFrame(@Body() body: any) {
		return this.generate.enqueueFrame(body);
	}

	@Post('generate/select')
	select(@Body() body: any) {
		return this.generate.select(body);
	}
}
