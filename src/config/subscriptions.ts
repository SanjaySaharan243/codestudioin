export const FREE_R2I_LIMIT = 3;
export const FREE_TECHDEPTH_SLUGS = new Set(['c', 'cpp', 'java', 'python', 'javascript', 'typescript']);
export const PURCHASE_CATALOG: Record<string, { price: number; months: number | null; kind: 'subscription' | 'addon'; name: string }> = {
  'annual-999': { price: 999, months: 12, kind: 'subscription', name: 'Yearly' },
  'lifetime-2999': { price: 2999, months: null, kind: 'subscription', name: 'Lifetime' },
  'ai-r2i-monthly': { price: 299, months: 1, kind: 'addon', name: 'R2I AI' },
  'ai-mock-interview-monthly': { price: 299, months: 1, kind: 'addon', name: 'AI Mock Interview' },
  'ai-resume-review-monthly': { price: 299, months: 1, kind: 'addon', name: 'AI Resume Review' },
  'ai-interview-prep-kit-monthly': { price: 299, months: 1, kind: 'addon', name: 'AI Interview Prep' },
};
export type AccessRecord = { plan?: string; plan_id?: string | null; addon_type?: string; amount?: number; status: string; expires_at?: string | null };
export function activePurchase(record: AccessRecord, now = Date.now()) {
  return record.status === 'active' && (!record.expires_at || new Date(record.expires_at).getTime() > now);
}
export function purchaseAccess(subs: AccessRecord[], addons: AccessRecord[], feature: string, now = Date.now()) {
  return subs.some(s => {
    if (!activePurchase(s, now)) return false;
    const id = (s.plan_id || s.plan || '').toLowerCase();
    if (id === 'annual-999') return ['courses', 'techdepth', 'r2i', 'mock-interview', 'resume-review', 'interview-prep-kit'].includes(feature);
    if (id === 'lifetime-2999') return ['courses', 'techdepth', 'r2i', 'mock-interview', 'resume-review', 'interview-prep-kit'].includes(feature);
    // Older paid benefits are grandfathered, never inferred for new plans by price.
    if (['courses', 'techdepth', 'r2i'].includes(feature)) return (s.amount ?? 0) >= 499 || ['starter','monthly','yearly','lifetime','pro-lifetime','elite-lifetime','both'].includes(id);
    if (['mock-interview','resume-review'].includes(feature)) return (s.amount ?? 0) >= 999 || ['yearly','lifetime','pro-lifetime','elite-lifetime','both'].includes(id);
    if (feature === 'interview-prep-kit') return (s.amount ?? 0) >= 1999 || id === 'elite-lifetime';
    return false;
  }) || addons.some(a => {
    if (!activePurchase(a, now)) return false;
    const id = (a.addon_type || '').toLowerCase().replaceAll('_','-');
    if (feature === 'r2i') return id === 'ai-r2i-monthly';
    if (['mock-interview','resume-review'].includes(feature)) return id.includes(feature) || ['both','ai-suite'].includes(id);
    if (feature === 'interview-prep-kit') return id.includes('interview-prep-kit') || id.includes('interview-kit');
    return false;
  });
}
