import { Module } from '@nestjs/common';
import { SheetsController } from './sheets.controller';
import { SheetsService } from './sheets.service';
import { ArchitectService } from '../../sheets/architect.service';

@Module({
	controllers: [SheetsController],
	providers: [SheetsService, ArchitectService],
})
export class SheetsModule {}
