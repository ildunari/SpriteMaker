import { describe, it, expect } from 'vitest';
import { composeFramePrompt } from './composer';

describe('composeFramePrompt', () => {
	it('includes locks and negatives', () => {
		const text = composeFramePrompt({
			styleDNA: { art_mode: 'pixel', pixel_size: 16, style_tokens: ['SNES'], palette: ['#fff'] },
			frameSpec: { anim_key: 'idle', dir: 'N', frame_idx: 1, frame_count: 4, fps: 6, pose_prompt: 'breathing' },
			negatives: ['blur', 'extra limbs'],
			locks: { hair: 'brown', eyes: 'green', outfit: 'cloak', accents: ['gold'] },
		});
		expect(text).toMatch(/identity locks/);
		expect(text).toMatch(/blur, extra limbs/);
		expect(text).toMatch(/animation:idle/);
	});
});
