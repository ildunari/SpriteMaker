import { Injectable } from '@nestjs/common';
import { AiService } from '../../ai/ai.service';

@Injectable()
export class CharactersService {
	constructor(private readonly ai: AiService) {}

	async create(body: any) {
		return { id: 'char_stub', ...body };
	}

	async get(id: string) {
		return { id, name: 'Character' };
	}

	async plan(id: string, body: any) {
		const { userPrompt, projectSettings } = body || {};
		const plan = await this.ai.directPlan(userPrompt ?? '', projectSettings ?? {});
		return { characterId: id, plan };
	}
}
