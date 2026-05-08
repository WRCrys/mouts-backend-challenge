import { Pipe, PipeTransform } from '@angular/core';
import { discountPercent } from '../utils/discount.util';

@Pipe({ name: 'discountLabel', standalone: true, pure: true })
export class DiscountLabelPipe implements PipeTransform {
  transform(quantity: number): string {
    const pct = discountPercent(quantity);
    return pct > 0 ? `${pct}% off` : 'No discount';
  }
}
