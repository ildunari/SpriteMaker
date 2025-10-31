import { config } from 'dotenv';
import { resolve } from 'node:path';

export function loadEnv(): void {
	// First, try default .env resolution from current working directory
	config();
	// Fallback: try repository root .env (two levels up from services/api)
	if (!process.env.GOOGLE_API_KEY || !process.env.DATABASE_URL) {
		const rootEnv = resolve(__dirname, '../../../.env');
		config({ path: rootEnv, override: false });
	}
}


