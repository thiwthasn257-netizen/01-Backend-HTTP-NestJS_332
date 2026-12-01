import { Injectable } from '@nestjs/common';

const ZONE_FEES: Record<string, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

@Injectable()
export class ShippingService {
  calculate(weight: number, zone: string) {
    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = 50 + extraKg * 18;
    const zoneFee = ZONE_FEES[zone];

    return { weight, zone, baseFee, zoneFee, total: baseFee + zoneFee };
  }
}
