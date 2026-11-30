import { summarizeBill } from './billing.mjs';

const items = [
  { item: 'Rice bowl', unitPricePaise: 18_000, quantity: 2, taxBasisPoints: 500 },
  { item: 'Iced tea', unitPricePaise: 7_500, quantity: 1, taxBasisPoints: 500 },
];

const bill = summarizeBill(items, [20_000, 10_000]);
console.table(bill);
