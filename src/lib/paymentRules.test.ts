import {describe,it,expect} from 'vitest';
import {paymentActivation, type TrustedPayment, type TrustedOrder} from './paymentRules';
import {purchaseAccess} from '@/config/subscriptions';
const paidAt=Date.parse('2026-10-13T05:00:00Z')/1000;
const user='candidate';
function fixture(plan:string,amount:number):[TrustedPayment,TrustedOrder] {return [{id:'pay_abc',created_at:paidAt,status:'captured',order_id:'order_abc',currency:'INR',amount},{id:'order_abc',amount,currency:'INR',notes:{plan_id:plan,user_id:user}}];}
describe('verified plan activation',()=>{
 it('charges exactly ₹499 and unlocks courses plus R2I for one year',()=>{const f=fixture('annual-999',49900);const a=paymentActivation(...f,user);expect(a.plan.price).toBe(499);expect(a.expiresAt).toBe('2027-10-13T05:00:00.000Z');for(const feature of ['courses','techdepth','r2i'])expect(purchaseAccess([{plan:a.planId,status:'active',expires_at:a.expiresAt}],[],feature,paidAt*1000)).toBe(true);});
 it.each(['mock-interview','resume-review','interview-prep-kit'])('verified ₹499 yearly payment unlocks %s for exactly twelve months', feature => {
  const activated=paymentActivation(...fixture('annual-999',49900),user);
  expect(activated.plan.price).toBe(499);
  expect(activated.plan.kind).toBe('subscription');
  expect(activated.expiresAt).toBe('2027-10-13T05:00:00.000Z');
  const record={plan_id:activated.planId,status:'active',amount:activated.plan.price,expires_at:activated.expiresAt};
  expect(purchaseAccess([record],[],feature,Date.parse('2027-10-13T04:59:59Z'))).toBe(true);
  expect(purchaseAccess([record],[],feature,Date.parse('2027-10-13T05:00:00Z'))).toBe(false);
  expect(purchaseAccess([{...record,status:'pending'}],[],feature,paidAt*1000)).toBe(false);
 });
 it('charges exactly ₹999 and unlocks full courses and R2I forever',()=>{const f=fixture('lifetime-2999',99900);const a=paymentActivation(...f,user);expect(a.plan.price).toBe(999);expect(a.expiresAt).toBe(null);for(const feature of ['courses','techdepth','r2i'])expect(purchaseAccess([{plan:a.planId,status:'active',expires_at:a.expiresAt}],[],feature,Date.parse('2050-01-01'))).toBe(true);});
 it('rejects underpayment',()=>expect(()=>paymentActivation(...fixture('annual-999',100),user)).toThrow());
 it('rejects another account',()=>expect(()=>paymentActivation(...fixture('annual-999',49900),'other')).toThrow());
 it('rejects authorized but uncaptured payments',()=>{const [p,o]=fixture('annual-999',49900);expect(()=>paymentActivation({...p,status:'authorized'},o,user)).toThrow();});
 it('rejects mismatched orders and currencies',()=>{const [p,o]=fixture('annual-999',49900);expect(()=>paymentActivation(p,{...o,id:'order_other'},user)).toThrow();expect(()=>paymentActivation(p,{...o,currency:'USD'},user)).toThrow();});
 it('webhook retries preserve expiry',()=>{const f=fixture('annual-999',49900);expect(paymentActivation(...f).expiresAt).toBe(paymentActivation(...f).expiresAt);});
});
