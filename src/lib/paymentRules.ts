import { PURCHASE_CATALOG } from '@/config/subscriptions';
export interface TrustedPayment { id:string; created_at:number; status:string; order_id:string; currency:string; amount:number }
export interface TrustedOrder { id:string; amount:number; currency:string; notes?:{plan_id?:string;user_id?:string;user_email?:string} }
export function validatePaymentOrder(payment:TrustedPayment,order:TrustedOrder,expectedUser?:string) {
 const notes=order.notes;
 const planId=notes?.plan_id ?? '';
 const plan=Object.hasOwn(PURCHASE_CATALOG,planId) ? PURCHASE_CATALOG[planId] : undefined;
 if(!plan || !notes?.user_id || (expectedUser && notes.user_id!==expectedUser)) throw new Error('Payment does not belong to this account or plan.');
 if(!/^pay_[a-zA-Z0-9]+$/.test(payment.id) || !Number.isFinite(payment.created_at) || payment.created_at<=0 || payment.order_id!==order.id || payment.currency!=='INR' || order.currency!=='INR' || payment.amount!==plan.price*100 || order.amount!==plan.price*100) throw new Error('Payment details or amount do not match.');
 return {plan,planId,userId:notes.user_id,email:notes.user_email ?? null};
}
export function paymentActivation(payment:TrustedPayment,order:TrustedOrder,expectedUser?:string) {
 const {plan,planId,userId,email}=validatePaymentOrder(payment,order,expectedUser);
 if(payment.status!=='captured') throw new Error('Payment is not captured.');
 const expiry=new Date(payment.created_at*1000);
 if(plan.months) expiry.setUTCMonth(expiry.getUTCMonth()+plan.months);
 return {plan,planId,userId,email,expiresAt:plan.months ? expiry.toISOString() : null};
}
