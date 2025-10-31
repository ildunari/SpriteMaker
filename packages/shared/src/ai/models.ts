export const MODELS = {
	LLM_DIRECTOR: 'gemini-2.5-flash',
	IMAGEN_FAST: 'imagen-4.0-fast-generate-001',
	GEMINI_IMAGE: 'gemini-2.5-flash-image',
} as const;

export type ModelKey = keyof typeof MODELS;

export const DEFAULTS = {
	aspectRatio: '1:1',
	candidatesPerFrame: 5,
};
