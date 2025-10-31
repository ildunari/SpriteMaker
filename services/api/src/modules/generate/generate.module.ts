import { Module } from '@nestjs/common';
import { GenerateController } from './generate.controller';
import { GenerateService } from './generate.service';
import { EvaluatorService } from './evaluator.service';

@Module({
	controllers: [GenerateController],
	providers: [GenerateService, EvaluatorService],
})
export class GenerateModule {}
