import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

const TYPES = ['general', 'reserve', 'reference'];

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(@Query('days') days?: string, @Query('type') type?: string) {
    if (days === undefined || days.trim() === '') {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const d = Number(days);
    if (!Number.isInteger(d) || d < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (type === undefined || !TYPES.includes(type)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    return this.fineService.calculate(d, type);
  }
}
