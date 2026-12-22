import {getOrderTotal} from '../src/data/handling.js';

export function couponPrice(code, unitPrice, quantity) {
  const normalized = String(code ?? '').trim();
  if (!normalized) return {amount: getOrderTotal(unitPrice, quantity), coupon: null};
  const activeCode = 'GTA6';
  if (normalized.toLowerCase() !== activeCode.toLowerCase()) throw new Error('Invalid coupon code.');
  return {amount: Math.round(getOrderTotal(unitPrice, quantity) * 0.94 * 100) / 100, coupon: activeCode};
}
