import { createFileRoute } from '@tanstack/react-router';

export const Route=createFileRoute('/api/public/razorpay-webhook')({server:{handlers:{POST:async({request})=>{
 const {signed,razorpay,activatePayment}=await import('@/lib/payments.server');
 const secret=process.env['RAZORPAY_WEBHOOK_SECRET']; const raw=await request.text();
 if(!secret || !await signed(raw,secret,request.headers.get('x-razorpay-signature') || '')) return Response.json({error:'Invalid signature'},{status:400});
 try {
  const event=JSON.parse(raw);
  if(event.event!=='payment.captured') return Response.json({ok:true,skipped:true});
  const entity=event.payload?.payment?.entity;
  if(!entity?.id || !entity.order_id) return Response.json({error:'Missing payment'},{status:400});
  const [payment,order]=await Promise.all([razorpay(`payments/${encodeURIComponent(entity.id)}`),razorpay(`orders/${encodeURIComponent(entity.order_id)}`)]);
  await activatePayment(payment,order); return Response.json({ok:true});
 }catch {return Response.json({error:'Payment reconciliation failed'},{status:500});}
}}}});
