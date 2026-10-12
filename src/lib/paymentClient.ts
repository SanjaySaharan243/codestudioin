import { supabase } from '@/integrations/supabase/client';
import { createPaymentOrder, verifyPaymentOrder } from './payments.functions';
type Options = {body: Record<string, unknown>};
type Result<T> = {data:T; error:null} | {data:null; error:Error};
type Order = {order_id:string; amount:number; currency:string; key_id:string | undefined};
type Verified = {success:boolean; payment_id:string; message:string; error?:string};
export function paymentRequest(name: 'create-razorpay-order', options: Options): Promise<Result<Order>>;
export function paymentRequest(name: 'verify-razorpay-payment', options: Options): Promise<Result<Verified>>;
export async function paymentRequest(name: string, options: Options): Promise<Result<Order | Verified>> {
 try {
  const {data}=await supabase.auth.getSession();
  if(!data.session) throw new Error('Please sign in.');
  const token=data.session.access_token;
  const result=name==='create-razorpay-order'
   ? await createPaymentOrder({data:{token,plan_id:String(options.body.plan_id)}})
   : await verifyPaymentOrder({data:{token,razorpay_order_id:String(options.body.razorpay_order_id),razorpay_payment_id:String(options.body.razorpay_payment_id),razorpay_signature:String(options.body.razorpay_signature)}});
  return {data:result,error:null};
 }catch(error){return {data:null,error:error instanceof Error?error:new Error('Payment failed')};}
}
