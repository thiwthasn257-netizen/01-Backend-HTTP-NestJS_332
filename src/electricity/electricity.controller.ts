import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

const TYPES = ['residential', 'business'];

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  calculate(@Query('units') units?: string, @Query('type') type?: string) {
    // ตรวจจำนวนหน่วย: ต้องไม่ว่าง เป็นจำนวนเต็ม และไม่ติดลบ
    if (units === undefined || units.trim() === '') {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const u = Number(units);
    if (!Number.isInteger(u) || u < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // ตรวจประเภทผู้ใช้
    if (type === undefined || !TYPES.includes(type)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    return this.electricityService.calculate(u, type);
  }
}
