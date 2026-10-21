import { validatePaymentOrder, type TrustedPayment, type TrustedOrder } from './paymentRules';

/** Only read capture state; never charge again or grant access on authorization. */
export async function waitForPaymentCapture(
  initial: TrustedPayment,
  order: TrustedOrder,
  userId: string,
  readPayment: (id: string) => Promise<TrustedPayment>,
  pause: () => Promise<void> = () => new Promise(resolve => setTimeout(resolve, 1500)),
) {
  let payment = initial;
  for (let attempt = 0; attempt < 6; attempt++) {
    if (payment.id !== initial.id) throw new Error('Payment identity does not match.');
    validatePaymentOrder(payment, order, userId);
    if (payment.status === 'captured') return payment;
    if (payment.status !== 'authorized') throw new Error('Payment has not completed. Check your payment status before trying again.');
    if (attempt < 5) {
      await pause();
      payment = await readPayment(initial.id);
    }
  }
  throw new Error('Your payment is awaiting confirmation. Access will activate after capture; re-check on /unlock-check and do not pay again.');
}