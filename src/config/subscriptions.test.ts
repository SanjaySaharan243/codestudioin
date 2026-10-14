import {describe,it,expect} from 'vitest';
import {purchaseAccess,activePurchase,PURCHASE_CATALOG,FREE_TECHDEPTH_SLUGS} from './subscriptions';
import {pricingPlans} from '@/lib/razorpay';
describe('subscription access',()=>{
 const now=Date.parse('2026-10-12T00:00:00Z');
 const sub=(plan:string,amount:number,expires_at:string|null=null)=>({plan,amount,status:'active',expires_at});
 it('has exactly six purchasable products and six free technologies',()=>{expect(Object.keys(PURCHASE_CATALOG)).toHaveLength(6);expect(FREE_TECHDEPTH_SLUGS.size).toBe(6);});
 it('yearly only grants courses and R2I, never other tools by price',()=>{const s=[sub('annual-999',999,'2027-10-12')];expect(purchaseAccess(s,[],'r2i',now)).toBe(true);expect(purchaseAccess(s,[],'courses',now)).toBe(true);for(const f of ['mock-interview','resume-review','interview-prep-kit'])expect(purchaseAccess(s,[],f,now)).toBe(false);});
 it('lifetime grants all four tools',()=>{for(const f of ['courses','r2i','mock-interview','resume-review','interview-prep-kit'])expect(purchaseAccess([sub('lifetime-2999',2999)],[],f,now)).toBe(true);});
 it('expired yearly access is denied',()=>expect(purchaseAccess([sub('annual-999',999,'2026-10-11')],[],'r2i',now)).toBe(false));
 it('monthly tool access is scoped and expires',()=>{const a={status:'active',addon_type:'ai-resume-review-monthly',expires_at:'2026-11-01'};expect(purchaseAccess([], [a],'resume-review',now)).toBe(true);expect(purchaseAccess([], [a],'mock-interview',now)).toBe(false);expect(purchaseAccess([], [a],'courses',now)).toBe(false);expect(purchaseAccess([], [a],'resume-review',Date.parse('2026-11-02'))).toBe(false);});
 it('preserves legacy lifetime and individual purchases',()=>{expect(purchaseAccess([sub('pro-lifetime',999)],[],'mock-interview',now)).toBe(true);expect(purchaseAccess([sub('pro-lifetime',999)],[],'interview-prep-kit',now)).toBe(false);expect(purchaseAccess([sub('elite-lifetime',1999)],[],'interview-prep-kit',now)).toBe(true);expect(purchaseAccess([],[{status:'active',addon_type:'both'}],'resume-review',now)).toBe(true);});
 it('rejects invalid dates and non-active purchases',()=>{expect(activePurchase(sub('annual-999',999,'invalid'),now)).toBe(false);expect(activePurchase({...sub('lifetime-2999',2999),status:'cancelled'},now)).toBe(false);});
 it('presents the agreed comparison prices and budget framing',()=>{const yearly=pricingPlans.find(plan=>plan.id==='annual-999');const lifetime=pricingPlans.find(plan=>plan.id==='lifetime-2999');expect(yearly).toMatchObject({price:999,originalPrice:'₹2,999',discount:'Save 67%'});expect(yearly?.smallText).toContain('₹3/day');expect(lifetime).toMatchObject({price:2999,originalPrice:'₹9,999',discount:'Save 70%'});});
});
