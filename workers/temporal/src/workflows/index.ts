// Workflows (stubs)
export async function PlanWorkflow(projectId: string, characterId: string) {
	// Compose plan via Director, persist to DB (implemented later)
	return { projectId, characterId };
}

export async function FrameGenWorkflow(
	characterId: string,
	anim: string,
	dir: string,
	frameIdx: number,
) {
	// Compose prompt, generate N=5, evaluate, persist (implemented later)
	return { characterId, anim, dir, frameIdx };
}

export async function SheetBuildWorkflow(characterId: string, preset: string) {
	// Assemble atlas and manifest (implemented later)
	return { characterId, preset };
}
