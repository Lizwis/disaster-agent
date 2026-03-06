import { Module } from '@nestjs/common';
import { DisasterController } from './disaster.controller.js';
import { DisasterService } from './disaster.service.js';

export class AppModule {}

Module({
  controllers: [DisasterController],
  providers: [DisasterService],
})(AppModule);
