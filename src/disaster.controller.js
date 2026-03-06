import { Controller, Post, Get, Body, Inject } from '@nestjs/common';
import { DisasterService } from './disaster.service.js';

@Controller('disasters')
export class DisasterController {
  // Use @Inject to ensure the service is passed in correctly in JS
  constructor(@Inject(DisasterService) disasterService) {
    this.disasterService = disasterService;
  }

  @Post()
  async create(@Body() body) {
    const result = await this.disasterService.create(body);
    return result;
  }

  @Get()
  async findAll() {
    return this.disasterService.findAll();
  }
}
