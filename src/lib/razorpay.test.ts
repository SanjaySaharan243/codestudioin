import { afterEach, describe, expect, it, vi } from 'vitest';

const { requestMock } = vi.hoisted(() => ({ requestMock: vi.fn() }));
vi.mock('./paymentClient', () => ({ paymentRequest: requestMock }));
vi.mock('./analytics', () => ({ trackBeginCheckout: vi.fn(), trackPurchase: vi.fn() }));

import { initiatePayment, pricingPlans } from './razorpay';

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe('yearly checkout confirmation', () => {
  it('surfaces a failed membership refresh instead of an unhandled success promise', async () => {
    const plan = pricingPlans.find(item => item.id === 'annual-999');
    if (!plan) throw new Error('Yearly plan is missing');
    let handler: ((response: unknown) => Promise<void>) | undefined;
    class Checkout {
      constructor(options: { handler: typeof handler }) { handler = options.handler; }
      on() {}
      open() {}
    }
    vi.stubGlobal('window', { Razorpay: Checkout });
    requestMock
      .mockResolvedValueOnce({ data: { order_id: 'order_yearly', amount: 99900, currency: 'INR', key_id: 'public_checkout_key' }, error: null })
      .mockResolvedValueOnce({ data: { success: true, payment_id: 'pay_yearly', message: 'Activated' }, error: null });
    const onSuccess = vi.fn().mockRejectedValue(new Error('Membership still syncing'));
    const onError = vi.fn();
    await initiatePayment({ plan, userId: 'member', userEmail: '', userName: '', onSuccess, onError });
    if (!handler) throw new Error('Checkout did not open');
    await handler({ razorpay_order_id: 'order_yearly', razorpay_payment_id: 'pay_yearly', razorpay_signature: 'signature' });
    expect(onSuccess).toHaveBeenCalledWith(expect.objectContaining({ payment_id: 'pay_yearly' }));
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ message: 'Membership still syncing' }));
  });
});