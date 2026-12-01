import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

const ZONES = ['bangkok', 'north', 'south'];

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  calculate(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    if (weight === undefined || weight.trim() === '') {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }
    const w = Number(weight);
    if (!Number.isFinite(w) || w <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    if (zone === undefined || !ZONES.includes(zone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    return this.shippingService.calculate(w, zone);
  }
}
