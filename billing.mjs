function requireInteger(value, minimum, maximum, label) {
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
    throw new RangeError(`${label} must be an integer between ${minimum} and ${maximum}`);
  }
}

function currencyAmount(value, label) {
  requireInteger(value, 0, Number.MAX_SAFE_INTEGER, label);
  return BigInt(value);
}

export function summarizeBill(items, paymentsPaise = []) {
  let subtotalPaise = 0n;
  let taxPaise = 0n;

  for (const { unitPricePaise, quantity, taxBasisPoints } of items) {
    requireInteger(quantity, 1, Number.MAX_SAFE_INTEGER, 'Quantity');
    requireInteger(taxBasisPoints, 0, 10_000, 'Tax rate');
    const linePaise = currencyAmount(unitPricePaise, 'Unit price') * BigInt(quantity);
    subtotalPaise += linePaise;
    taxPaise += (linePaise * BigInt(taxBasisPoints) + 5_000n) / 10_000n;
  }

  const totalPaise = subtotalPaise + taxPaise;
  const paidPaise = paymentsPaise.reduce(
    (sum, payment) => sum + currencyAmount(payment, 'Payment'),
    0n,
  );
  const balancePaise = totalPaise - paidPaise;

  return {
    subtotalPaise,
    taxPaise,
    totalPaise,
    paidPaise,
    duePaise: balancePaise > 0n ? balancePaise : 0n,
    overpaidPaise: balancePaise < 0n ? -balancePaise : 0n,
  };
}
