import { Injectable } from '@nestjs/common';

const SERVICE_CHARGES: Record<string, number> = {
  residential: 40,
  business: 90,
};

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    // ขั้นบันได: 150 หน่วยแรก หน่วยละ 3 บาท ส่วนที่เกินหน่วยละ 4 บาท
    const first = Math.min(units, 150);
    const rest = Math.max(0, units - 150);
    const energyCharge = first * 3 + rest * 4;
    const serviceCharge = SERVICE_CHARGES[type];

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total: energyCharge + serviceCharge,
    };
  }
}
