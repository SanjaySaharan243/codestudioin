import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { PURCHASE_CATALOG } from '@/config/subscriptions';
export const createPaymentOrder=createServerFn({method:'POST'})
 .middleware([requireSupabaseAuth])
 .inputValidator(value=>z.object({plan_id:z.string().max(80)}).parse(value))
 .handler(async({data,context})=>{
  const {razorpay}=await import('./payments.server');
  const user={id:context.userId,email:String(context.claims.email || "")}; const plan=Object.hasOwn(PURCHASE_CATALOG,data.plan_id) ? PURCHASE_CATALOG[data.plan_id] : undefined;
  if(!plan) throw new Error('This plan is no longer sold. Choose a current plan.');
  const order=await razorpay('orders',{amount:plan.price*100,currency:'INR',receipt:`cs_${crypto.randomUUID().slice(0,20)}`,notes:{plan_id:data.plan_id,user_id:user.id,user_email:user.email}});
  if(!order.id || order.amount!==plan.price*100 || order.currency!=='INR') throw new Error('Checkout returned an invalid order. Please try again.');
  return {order_id:order.id,amount:order.amount,currency:order.currency,key_id:process.env['RAZORPAY_KEY_ID']};
 });
export const verifyPaymentOrder=createServerFn({method:'POST'})
 .middleware([requireSupabaseAuth])
 .inputValidator(value=>z.object({razorpay_order_id:z.string().regex(/^order_[a-zA-Z0-9]+$/),razorpay_payment_id:z.string().regex(/^pay_[a-zA-Z0-9]+$/),razorpay_signature:z.string()}).parse(value))
 .handler(async({data,context})=>{
  const {razorpay,signed,activatePayment}=await import('./payments.server');
  const user={id:context.userId,email:String(context.claims.email || "")}; const secret=process.env['RAZORPAY_KEY_SECRET'];
  if(!secret || !await signed(`${data.razorpay_order_id}|${data.razorpay_payment_id}`,secret,data.razorpay_signature)) throw new Error('Invalid payment signature.');
  const [payment,order]=await Promise.all([razorpay(`payments/${data.razorpay_payment_id}`),razorpay(`orders/${data.razorpay_order_id}`)]);
   const {waitForPaymentCapture}=await import('./paymentCapture.server');
   const captured=await waitForPaymentCapture(payment,order,user.id,id=>razorpay(`payments/${id}`));
   return activatePayment(captured,order,user.id);
 });
