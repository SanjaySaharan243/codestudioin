import { createClient } from '@supabase/supabase-js';
import { paymentActivation } from './paymentRules';
export async function paymentUser(token: string) {
 const url=process.env['SUPABASE_URL']; const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if (!url || !key) throw new Error('Payments are not configured.');
 const db=createClient(url,key,{auth:{persistSession:false},global:{headers:{Authorization:`Bearer ${token}`}}});
 const {data,error}=await db.auth.getClaims(token);
 if(error || !data?.claims.sub) throw new Error('Please sign in again.');
 return {id:data.claims.sub,email:String(data.claims.email || '')};
}
export async function razorpay(path: string, body?: unknown) {
 const id=process.env['RAZORPAY_KEY_ID']; const secret=process.env['RAZORPAY_KEY_SECRET'];
 if(!id || !secret) throw new Error('Payments are not configured.');
 const response=await fetch(`https://api.razorpay.com/v1/${path}`,{method:body?'POST':'GET',headers:{Authorization:`Basic ${btoa(`${id}:${secret}`)}`,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
 if(!response.ok) throw new Error('Razorpay could not confirm this request.');
 return response.json();
}
export async function signed(value: string, secret: string, signature: string) {
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 if(!/^[a-f0-9]{64}$/i.test(signature)) return false;
 return crypto.subtle.verify('HMAC',key,Uint8Array.from(signature.match(/../g) ?? [],v=>parseInt(v,16)),new TextEncoder().encode(value));
}
export async function activatePayment(payment: any, order: any, expectedUser?: string) {
 const {plan,planId,userId,email,expiresAt}=paymentActivation(payment,order,expectedUser);
 const {supabaseAdmin:admin}=await import('@/integrations/supabase/client.server');
 const table=plan.kind==='addon'?'addon_subscriptions':'subscriptions';
 const existing=await admin.from(table).select('id').eq('payment_id',payment.id).maybeSingle();
 if(existing.error) throw new Error('Could not check payment activation.');
 if(existing.data) return {success:true,payment_id:payment.id,message:'Already activated'};
 // Deterministic expiry keeps client verification and webhook retries identical.
 const shared={firebase_uid:userId,amount:plan.price,status:'active',payment_id:payment.id,expires_at:expiresAt};
 const row=plan.kind==='addon'?{...shared,user_id:userId,addon_type:planId,razorpay_order_id:order.id}:{...shared,plan:planId,plan_id:planId,order_id:order.id,email};
 const result=plan.kind==='addon'?await admin.from('addon_subscriptions').upsert(row as any,{onConflict:'payment_id'}):await admin.from('subscriptions').upsert(row as any,{onConflict:'payment_id'});
 if(result.error) throw new Error('Payment received, but access could not be saved. Contact support with your payment ID.');
 await admin.from('webhook_events').insert({event_type:'payment.captured',source:'razorpay',outcome:'activated',signature_valid:true,payment_id:payment.id,order_id:order.id,plan_id:planId,kind:plan.kind,firebase_uid:userId,amount:plan.price});
 return {success:true,payment_id:payment.id,message:'Payment verified and access activated'};
}
