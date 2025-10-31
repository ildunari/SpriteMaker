import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { loadEnv } from './utils/loadEnv';
import { LoggingInterceptor } from './common/logging.interceptor';

async function bootstrap() {
	loadEnv();
	const app = await NestFactory.create(AppModule, { logger: ['log', 'error', 'warn'] });
	app.useGlobalInterceptors(new LoggingInterceptor());
	const port = process.env.PORT || 3001;
	await app.listen(port);
	// eslint-disable-next-line no-console
	console.log(`API listening on http://localhost:${port}`);
}

bootstrap();
