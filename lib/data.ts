import seedData from '@/data/seed.json';

export interface Plan {
  id: string;
  name: string;
  type: string;
  rate: number;
  accelerator: { threshold: string; multiplier: number } | null;
  description: string;
}

export interface Rep {
  id: string;
  name: string;
  role: string;
  quota: number;
  quotaType: string;
  planId: string;
  token: string;
  attainmentPct: number;
}

export interface Deal {
  id: string;
  repId: string;
  dealName: string;
  closedDate: string;
  amount: number;
  rate: number;
  commission: number;
  status: 'PAID' | 'PENDING' | 'DISPUTED';
  daysOld: number;
  acceleratorApplied: boolean;
  notes: string | null;
}

export interface SeedData {
  period: string;
  plans: Plan[];
  reps: Rep[];
  deals: Deal[];
}

const data = seedData as SeedData;

export function getPeriod() {
  return data.period;
}

export function getPlans(): Plan[] {
  return data.plans;
}

export function getReps(): Rep[] {
  return data.reps;
}

export function getDeals(): Deal[] {
  return data.deals as Deal[];
}

export function getRepByToken(token: string): Rep | undefined {
  return data.reps.find((r) => r.token === token);
}

export function getDealsByRep(repId: string): Deal[] {
  return (data.deals as Deal[]).filter((d) => d.repId === repId);
}

export function getPlanById(planId: string): Plan | undefined {
  return data.plans.find((p) => p.id === planId);
}

export function getDashboardSummary() {
  const deals = data.deals as Deal[];
  const totalCommissions = deals.reduce((sum, d) => sum + d.commission, 0);
  const paid = deals.filter((d) => d.status === 'PAID').reduce((sum, d) => sum + d.commission, 0);
  const pending = deals.filter((d) => d.status === 'PENDING').reduce((sum, d) => sum + d.commission, 0);
  const disputed = deals.filter((d) => d.status === 'DISPUTED').reduce((sum, d) => sum + d.commission, 0);
  return { totalCommissions, paid, pending, disputed };
}

export function getRepSummary(repId: string) {
  const deals = getDealsByRep(repId);
  const totalEarned = deals.reduce((sum, d) => sum + d.commission, 0);
  const totalPaid = deals.filter((d) => d.status === 'PAID').reduce((sum, d) => sum + d.commission, 0);
  const totalPending = deals.filter((d) => d.status === 'PENDING').reduce((sum, d) => sum + d.commission, 0);
  const totalDisputed = deals.filter((d) => d.status === 'DISPUTED').reduce((sum, d) => sum + d.commission, 0);
  const dealsClosed = deals.length;
  return { totalEarned, totalPaid, totalPending, totalDisputed, dealsClosed };
}

export function hasPendingOverdue(repId: string): boolean {
  const deals = getDealsByRep(repId);
  return deals.some((d) => d.status === 'PENDING' && d.daysOld > 15);
}
