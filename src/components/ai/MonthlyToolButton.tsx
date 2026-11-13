import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { paymentRequest } from '@/lib/paymentClient';
import { loadRazorpayScript } from '@/lib/razorpay';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
export function MonthlyToolButton({planId,label}:{planId:string;label:string}) {
 const {user,refreshEntitlements}=useAuth(); const [busy,setBusy]=useState(false);
 const buy=async()=>{
  if(!user){toast.info('Please sign in first.');return;}
  setBusy(true);
  try{
   if(!await loadRazorpayScript()) throw new Error('Could not load checkout.');
   const order=await paymentRequest('create-razorpay-order',{body:{plan_id:planId}});
   if(order.error) throw order.error;
   const checkout=new window.Razorpay({key:order.data.key_id,order_id:order.data.order_id,amount:order.data.amount,currency:order.data.currency,name:'CodeStudio',description:`${label} · one month`,prefill:{email:user.email},modal:{ondismiss:()=>setBusy(false)},handler:async(response:Record<string,unknown>)=>{
    const result=await paymentRequest('verify-razorpay-payment',{body:response});
    if(result.error){toast.error(result.error.message);setBusy(false);return;}
    if(!result.data.success){toast.error('Payment verification failed.');setBusy(false);return;}
    try{await refreshEntitlements(result.data.payment_id);toast.success('Your tool is unlocked for one month.');}
    catch(error){toast.error(error instanceof Error?error.message:'Could not refresh access. Do not pay again.');}
    setBusy(false);
   }});checkout.on('payment.failed',()=>{setBusy(false);toast.error('Payment failed.');});checkout.open();
  }catch(e){toast.error(e instanceof Error?e.message:'Payment failed.');setBusy(false);}
 };
 void buy; void busy; return <Button asChild variant="outline"><a href="/premium-vault#pricing">{label} — Yearly ₹499 or Lifetime ₹999</a></Button>;
}
