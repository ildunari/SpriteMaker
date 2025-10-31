import { describe, it, expect } from 'vitest';
import { ArchitectService } from './architect.service';

const px = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAuMBgQ6Z2jQAAAAASUVORK5CYII=';

describe('ArchitectService', () => {
	it('builds an atlas and manifest with correct dimensions', async () => {
		const svc = new ArchitectService();
		const { atlasBase64, manifest } = await svc.buildAtlas({ images: [px, px, px], cols: 5, frameWidth: 64, frameHeight: 64 });
		expect(atlasBase64.length).toBeGreaterThan(10);
		expect(manifest.size.w).toBe(64 * 3);
		expect(manifest.size.h).toBe(64);
		expect(manifest.animations.idle.frames.length).toBe(3);
	});
});
