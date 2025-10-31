import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
	@Get('health')
	getHealth() {
		return {
			status: 'ok',
			env: {
				hasGoogleKey: Boolean(process.env.GOOGLE_API_KEY),
				hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
				liveGenai: process.env.LIVE_GENAI === '1',
				mockAi: process.env.MOCK_AI !== '0',
			},
		};
	}
}
