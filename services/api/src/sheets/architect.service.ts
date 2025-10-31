import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

export interface BuildAtlasInput {
	images: string[]; // base64 PNGs
	cols?: number; // grid columns
	frameWidth: number;
	frameHeight: number;
}

@Injectable()
export class ArchitectService {
	async buildAtlas({ images, cols = 5, frameWidth, frameHeight }: BuildAtlasInput) {
		const usedCols = Math.min(cols, Math.max(1, images.length));
		const rows = Math.ceil(images.length / usedCols);
		const width = usedCols * frameWidth;
		const height = rows * frameHeight;
		const composites: sharp.OverlayOptions[] = [];
		for (let i = 0; i < images.length; i++) {
			const x = (i % cols) * frameWidth;
			const y = Math.floor(i / cols) * frameHeight;
			const b64 = images[i] ?? '';
			let inputBuf: Buffer;
			try {
				inputBuf = Buffer.from(b64, 'base64');
				if (!inputBuf.length) throw new Error('empty');
				// Resize to frame size to ensure consistent overlays
				inputBuf = await sharp(inputBuf).resize(frameWidth, frameHeight, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
			} catch {
				inputBuf = await sharp({ create: { width: frameWidth, height: frameHeight, channels: 4, background: { r: 200, g: 200, b: 200, alpha: 255 } } }).png().toBuffer();
			}
			composites.push({ input: inputBuf, top: y, left: x });
		}
		const atlas = await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
			.composite(composites)
			.png()
			.toBuffer();

		const frames = images.map((_, i) => ({ x: (i % cols) * frameWidth, y: Math.floor(i / cols) * frameHeight }));
		const manifest = {
			engine: 'godot-spriteframes',
			size: { w: width, h: height },
			frameSize: { w: frameWidth, h: frameHeight },
			animations: { idle: { fps: 6, loop: true, frames } },
			directions: ['N'],
			origin: { x: Math.round(frameWidth / 2), y: Math.round(frameHeight * 0.875) },
			collision: { w: Math.round(frameWidth * 0.4), h: Math.round(frameHeight * 0.5), ox: 0, oy: 0 },
			meta: {},
		};
		return { atlasBase64: atlas.toString('base64'), manifest };
	}
}
