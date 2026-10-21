import { describe, expect, it, vi } from 'vitest';
import { waitForPaymentCapture } from './paymentCapture.server';

const order = { id: 'order_yearly', amount: 99900, currency: 'INR', notes: { plan_id: 'annual-999', user_id: 'member' } };
const authorized = { id: 'pay_yearly', order_id: order.id, amount: 99900, currency: 'INR', status: 'authorized', created_at: 1791896400 };
const pause = async () => {};

describe('yearly capture confirmation', () => {
  it('waits for the same ₹999 yearly payment to become captured', async () => {
    const captured = { ...authorized, status: 'captured' };
    const read = vi.fn().mockResolvedValueOnce(authorized).mockResolvedValueOnce(captured);
    expect(await waitForPaymentCapture(authorized, order, 'member', read, pause)).toEqual(captured);
    expect(read).toHaveBeenCalledTimes(2);
    expect(read).toHaveBeenCalledWith('pay_yearly');
  });
  it('does not grant access when capture stays pending', async () => {
    const read = vi.fn().mockResolvedValue(authorized);
    await expect(waitForPaymentCapture(authorized, order, 'member', read, pause)).rejects.toThrow('do not pay again');
    expect(read).toHaveBeenCalledTimes(5);
  });
  it('rejects another account before making additional provider calls', async () => {
    const read = vi.fn();
    await expect(waitForPaymentCapture(authorized, order, 'other', read, pause)).rejects.toThrow('account');
    expect(read).not.toHaveBeenCalled();
  });
  it('rejects a changed amount or payment identity during confirmation', async () => {
    for (const changed of [{ ...authorized, amount: 100 }, { ...authorized, id: 'pay_other' }]) {
      await expect(waitForPaymentCapture(authorized, order, 'member', async () => changed, pause)).rejects.toThrow();
    }
  });
});