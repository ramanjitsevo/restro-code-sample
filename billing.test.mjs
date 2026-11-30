import assert from 'node:assert/strict';
import { test } from 'node:test';
import { summarizeBill } from './billing.mjs';

test('rounds item tax and adds split payments', () => {
  assert.deepEqual(
    summarizeBill([{ unitPricePaise: 101, quantity: 2, taxBasisPoints: 250 }], [100, 50]),
    {
      subtotalPaise: 202n,
      taxPaise: 5n,
      totalPaise: 207n,
      paidPaise: 150n,
      duePaise: 57n,
      overpaidPaise: 0n,
    },
  );
});

test('tracks an overpayment without showing a negative balance', () => {
  const bill = summarizeBill([{ unitPricePaise: 200, quantity: 1, taxBasisPoints: 0 }], [220]);
  assert.equal(bill.duePaise, 0n);
  assert.equal(bill.overpaidPaise, 20n);
});

test('rejects fractional prices and negative payments', () => {
  assert.throws(
    () => summarizeBill([{ unitPricePaise: 0.5, quantity: 1, taxBasisPoints: 0 }]),
    RangeError,
  );
  assert.throws(() => summarizeBill([], [-1]), RangeError);
});
