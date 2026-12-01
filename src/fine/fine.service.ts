import { Injectable } from '@nestjs/common';

const RATES: Record<string, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

const MAX_FINE = 500;
const GRACE_DAYS = 3;

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    const chargeableDays = Math.max(0, days - GRACE_DAYS);
    const rate = RATES[type];
    const total = Math.min(MAX_FINE, chargeableDays * rate);

    return { days, type, chargeableDays, rate, total };
  }
}
