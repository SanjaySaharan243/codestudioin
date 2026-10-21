import { describe, expect, it } from 'vitest';
import { hasActivatedPayment } from './entitlementRefresh';

const now = Date.parse('2026-10-21T14:14:00Z');
const yearly = {
  plan_id: 'annual-999', amount: 999, status: 'active',
  payment_id: 'pay_yearly', expires_at: '2027-10-21T14:14:00Z',
};

describe('verified payment refresh', () => {
  it('waits for the ₹999 yearly receipt rather than an older purchase', () => {
    const older = { ...yearly, payment_id: 'pay_previous' };
    expect(hasActivatedPayment([older], [], 'pay_yearly', now)).toBe(false);
    expect(hasActivatedPayment([older, yearly], [], 'pay_yearly', now)).toBe(true);
  });
  it('does not confirm a yearly receipt that is expired or inactive', () => {
    expect(hasActivatedPayment([{ ...yearly, status: 'pending' }], [], 'pay_yearly', now)).toBe(false);
    expect(hasActivatedPayment([yearly], [], 'pay_yearly', Date.parse(yearly.expires_at))).toBe(false);
  });
  it('also confirms the specific individual-tool purchase', () => {
    const addon = { ...yearly, payment_id: 'pay_resume', addon_type: 'ai-resume-review-monthly' };
    expect(hasActivatedPayment([], [addon], 'pay_resume', now)).toBe(true);
    expect(hasActivatedPayment([], [addon], 'pay_yearly', now)).toBe(false);
  });
});