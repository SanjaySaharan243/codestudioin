import { createClient } from '@supabase/supabase-js';
import { PURCHASE_CATALOG } from '@/config/subscriptions';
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
 const notes=order.notes || {}; const plan=PURCHASE_CATALOG[notes.plan_id];
 if(!plan || !notes.user_id || expectedUser && notes.user_id!==expectedUser) throw new Error('Payment does not belong to this account or plan.');
 if(!/^pay_[a-zA-Z0-9]+$/.test(payment.id) || !Number.isFinite(payment.created_at) || payment.status!=='captured' || payment.order_id!==order.id || payment.currency!=='INR' || payment.amount!==plan.price*100 || order.amount!==plan.price*100) throw new Error('Payment is not captured or the amount does not match.');
 const {supabaseAdmin:admin}=await import('@/integrations/supabase/client.server');
 const table=plan.kind==='addon'?'addon_subscriptions':'subscriptions';
 const existing=await admin.from(table).select('id').eq('payment_id',payment.id).maybeSingle();
 if(existing.error) throw new Error('Could not check payment activation.');
 if(existing.data) return {success:true,payment_id:payment.id,message:'Already activated'};
 // Expiry is anchored to captured payment time, so webhook retries cannot extend access.
 const expiry=new Date(payment.created_at*1000);
 if(plan.months) expiry.setUTCMonth(expiry.getUTCMonth()+plan.months);
 const shared={firebase_uid:notes.user_id,amount:plan.price,status:'active',payment_id:payment.id,expires_at:plan.months?expiry.toISOString():null};
 const row=plan.kind==='addon'?{...shared,user_id:notes.user_id,addon_type:notes.plan_id,razorpay_order_id:order.id}:{...shared,plan:notes.plan_id,plan_id:notes.plan_id,order_id:order.id,email:notes.user_email || null};
 const result=plan.kind==='addon'?await admin.from('addon_subscriptions').upsert(row as any,{onConflict:'payment_id'}):await admin.from('subscriptions').upsert(row as any,{onConflict:'payment_id'});
 if(result.error) throw new Error('Payment received, but access could not be saved. Contact support with your payment ID.');
 await admin.from('webhook_events').insert({event_type:'payment.captured',source:'razorpay',outcome:'activated',signature_valid:true,payment_id:payment.id,order_id:order.id,plan_id:notes.plan_id,kind:plan.kind,firebase_uid:notes.user_id,amount:plan.price});
 return {success:true,payment_id:payment.id,message:'Payment verified and access activated'};
}
