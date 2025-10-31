import { Injectable } from '@nestjs/common';
import { ArchitectService } from '../../sheets/architect.service';

@Injectable()
export class SheetsService {
	constructor(private readonly architect: ArchitectService) {}

	async build(body: any) {
		const imgs: string[] = body?.images || [];
		const frameWidth = Number(body?.frameWidth ?? 64);
		const frameHeight = Number(body?.frameHeight ?? 64);
		const cols = Number(body?.cols ?? Math.min(5, imgs.length || 1));
		const { atlasBase64, manifest } = await this.architect.buildAtlas({ images: imgs, cols, frameWidth, frameHeight });
		return { sheetId: 'sheet_local', atlasBase64, manifest };
	}

	async get(id: string) {
		return { id, manifest: {}, image_url: '' };
	}
}
