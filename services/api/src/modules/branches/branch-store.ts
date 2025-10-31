export type Branch = { id: string; name: string; parentId?: string | null; snapshot: any };

const branches = new Map<string, Branch>();

export function createBranch(input: { name: string; parentId?: string | null; snapshot: any }): Branch {
	const id = `branch_${Math.random().toString(36).slice(2, 10)}`;
	const branch: Branch = { id, name: input.name || id, parentId: input.parentId ?? null, snapshot: input.snapshot ?? {} };
	branches.set(id, branch);
	return branch;
}

export function getBranch(id: string): Branch | undefined {
	return branches.get(id);
}

