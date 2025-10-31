import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class AiService {
	private readonly ai: any = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

	async directPlan(userPrompt: string, projectSettings: any) {
		const systemPrompt = 'You are SpriteStudio’s Director. Transform a short user prompt into a complete, engine-ready 2D sprite production plan. Output JSON only.';
		const response = await this.ai.models.generateContent({
			model: 'gemini-2.5-flash',
			contents: [
				{
					role: 'user',
					parts: [
						{
							text: `${systemPrompt}\n\nUser Request:\n${JSON.stringify({ userPrompt, projectSettings })}`,
						},
					],
				},
			],
		});
		return JSON.parse((response as any).text);
	}

	async generateFrameCandidates_Imagen(composedPrompt: string, config: any) {
		const response = await this.ai.models.generateImages({
			model: 'imagen-4.0-fast-generate-001',
			prompt: composedPrompt,
			config: {
				numberOfImages: Math.min(config.numberOfImages || 4, 4),
				aspectRatio: config.aspectRatio || '1:1',
				outputMimeType: 'image/png',
				seed: config.seed ?? Math.floor(Math.random() * 1_000_000),
				includeRaiReason: true,
				personGeneration: 'allow_adult',
				negativePrompt: config.negativePrompt || '',
				safetyFilterLevel: 'block_some',
			},
		});

		return (
			(response as any).generatedImages?.map((img: any, idx: number) => ({
				imageBytes: img.image?.imageBytes,
				imageUrl: img.image?.imageUri,
				raiReason: img.raiFilteredReason,
				seed: (config.seed ?? 0) + idx,
			})) || []
		);
	}

	async generateFrameCandidates_Gemini(composedPrompt: string, config: any) {
		const response = await this.ai.models.generateContent({
			model: 'gemini-2.5-flash-image',
			contents: [
				{ role: 'user', parts: [{ text: composedPrompt }] },
			],
			generationConfig: {
				responseModalities: ['IMAGE'],
				seed: config.seed ?? Math.floor(Math.random() * 1_000_000),
			},
		});

		const images: Array<{ imageBytes: string; mimeType?: string; seed: number }> = [];
		for (const candidate of (response as any).candidates || []) {
			for (const part of candidate.content?.parts || []) {
				if (part.inlineData) {
					images.push({
						imageBytes: part.inlineData.data,
						mimeType: part.inlineData.mimeType,
						seed: config.seed,
					});
				}
			}
		}
		return images;
	}

	async refineFrame(baseImageBytes: string, editPrompt: string, config: any) {
		const response = await this.ai.models.generateContent({
			model: 'gemini-2.5-flash-image',
			contents: [
				{
					role: 'user',
					parts: [
						{
							inlineData: { mimeType: 'image/png', data: baseImageBytes },
						},
						{ text: editPrompt },
					],
				},
			],
			generationConfig: { responseModalities: ['IMAGE'], seed: config.seed },
		});
		const edited = (response as any).candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData);
		return edited?.inlineData?.data as string | undefined;
	}
}
