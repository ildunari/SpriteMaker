import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AiModule } from './ai/ai.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { CharactersModule } from './modules/characters/characters.module';
import { GenerateModule } from './modules/generate/generate.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { SheetsModule } from './modules/sheets/sheets.module';
import { BranchesModule } from './modules/branches/branches.module';
import { StreamModule } from './modules/stream/stream.module';

@Module({
	imports: [
		AiModule,
		ProjectsModule,
		CharactersModule,
		GenerateModule,
		JobsModule,
		SheetsModule,
		BranchesModule,
		StreamModule,
	],
	controllers: [AppController],
	providers: [],
})
export class AppModule {}
