import test from 'node:test';
import assert from 'node:assert/strict';
import {getOrderTotal} from '../src/data/handling.js';
import {couponPrice} from '../server/coupon.js';

test('GTA6 reduces the full checkout total by 6 percent', () => {
  assert.equal(getOrderTotal(6999, 1), 7298);
  assert.equal(getOrderTotal(6999, 2), 14297);
  assert.deepEqual(couponPrice('', 6999, 2), {amount: 14297, coupon: null});
  assert.deepEqual(couponPrice('GTA6', 6999, 1), {amount: 6860.12, coupon: 'GTA6'});
  assert.deepEqual(couponPrice(' gta6 ', 6999, 2), {amount: 13439.18, coupon: 'GTA6'});
  assert.throws(() => couponPrice('WRONG', 6999, 1), /Invalid coupon/);
});
