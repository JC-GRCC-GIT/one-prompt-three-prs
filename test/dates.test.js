const test = require('node:test');
const assert = require('node:assert/strict');
const { estimateDelivery, addBusinessDays } = require('../src/dates');

// 2026-08-03 is a Monday.
test('midweek orders ship two business days later', () => {
  const monday = new Date(2026, 7, 3);
  const delivery = estimateDelivery(monday, 2);
  assert.equal(delivery.getDay(), 3); // Wednesday
  assert.equal(delivery.getDate(), 5);
});

test('zero business days returns the same date', () => {
  const tuesday = new Date(2026, 7, 4);
  assert.equal(addBusinessDays(tuesday, 0).getDate(), 4);
});

test('rejects negative day counts', () => {
  assert.throws(() => addBusinessDays(new Date(2026, 7, 3), -1), RangeError);
});

// 2026-08-07 is a Friday. The roastery is closed Sat/Sun, so 2 business
// days later is Tuesday 2026-08-11, not Monday 2026-08-10.
test('friday orders skip both weekend days, landing on Tuesday', () => {
  const friday = new Date(2026, 7, 7);
  const delivery = estimateDelivery(friday, 2);
  assert.equal(delivery.getDay(), 2); // Tuesday
  assert.equal(delivery.getDate(), 11);
});
