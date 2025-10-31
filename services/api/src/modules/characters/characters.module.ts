import { Module } from '@nestjs/common';
import { CharactersController } from './characters.controller';
import { CharactersService } from './characters.service';
import { AiModule } from '../../ai/ai.module';

@Module({
	imports: [AiModule],
	controllers: [CharactersController],
	providers: [CharactersService],
})
export class CharactersModule {}
