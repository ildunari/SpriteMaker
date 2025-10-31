interface ComposeParams {
	styleDNA: any;
	frameSpec: { anim_key: string; dir: string; frame_idx: number; frame_count: number; fps: number; pose_prompt: string };
	negatives: string[];
	locks: { hair?: string; eyes?: string; outfit?: string; accents?: string[] };
}

export function composeFramePrompt({ styleDNA, frameSpec, negatives, locks }: ComposeParams): string {
	const palette = Array.isArray(styleDNA?.palette) ? styleDNA.palette.join(',') : String(styleDNA?.palette ?? '');
	const styleTokens = Array.isArray(styleDNA?.style_tokens)
		? styleDNA.style_tokens.join(', ')
		: String(styleDNA?.style_tokens ?? '');
	const proportions = String(styleDNA?.proportions ?? '');

	return [
		'You generate 2D sprite frames with exact identity consistency.',
		'Always follow: art_mode, palette, proportions, outfit and color locks.',
		'Keep clear silhouettes and readable pixel clusters. Avoid extra background.',
		'',
		'[STYLE_DNA]',
		`- art_mode: ${styleDNA?.art_mode}, pixel_size: ${styleDNA?.pixel_size}, style_tokens: ${styleTokens}`,
		`- palette: ${palette}`,
		`- proportions: ${proportions}`,
		`- identity locks: hair:${locks.hair ?? ''}, eyes:${locks.eyes ?? ''}, outfit:${locks.outfit ?? ''}, accents:${(locks.accents ?? []).join(',')}`,
		'',
		'[FRAME_SPEC]',
		`- animation:${frameSpec.anim_key}, direction:${frameSpec.dir}, frame:${frameSpec.frame_idx}/${frameSpec.frame_count}, fps:${frameSpec.fps}`,
		`- pose: ${frameSpec.pose_prompt}`,
		'',
		'[RENDER_RULES]',
		' - composition: centered full-body, transparent background, no drop shadow',
		' - crop margin: 4px',
		' - sharp edges; no blur; avoid banding',
		' - consistency: keep outfit and emblem details consistent',
		'',
		'[NEGATIVE]',
		`- ${(negatives ?? []).join(', ')}`,
	].join('\n');
}
