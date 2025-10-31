import { Injectable } from '@nestjs/common';
import { createBranch, getBranch } from './branch-store';

@Injectable()
export class BranchesService {
	async create(body: any) {
		const branch = createBranch({ name: body?.name, parentId: body?.parent_branch_id, snapshot: body?.snapshot });
		return branch;
	}

	async get(id: string) {
		const b = getBranch(id);
		return b ?? { id, missing: true };
	}
}
