import { activePurchase, type AccessRecord } from '@/config/subscriptions';

type PurchaseReceipt = AccessRecord & { payment_id: string | null };

/** A previous membership must never stand in for the payment just verified. */
export function hasActivatedPayment(
  subscriptions: PurchaseReceipt[],
  addons: PurchaseReceipt[],
  paymentId: string,
  now = Date.now(),
) {
  return [...subscriptions, ...addons].some(
    record => record.payment_id === paymentId && activePurchase(record, now),
  );
}