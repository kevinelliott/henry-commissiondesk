import { getRepByToken, getDealsByRep, getPlanById, getRepSummary, getPeriod } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PAID: 'bg-green-100 text-green-700',
    PENDING: 'bg-yellow-100 text-yellow-700',
    DISPUTED: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export default async function RepPortalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const rep = getRepByToken(token);
  if (!rep) return notFound();

  const deals = getDealsByRep(rep.id);
  const plan = getPlanById(rep.planId);
  const summary = getRepSummary(rep.id);
  const period = getPeriod();

  const firstName = rep.name.split(' ')[0];
  const attainmentPct = Math.min(rep.attainmentPct, 100);
  const overQuota = rep.attainmentPct > 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-indigo-600 text-white">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-2">
            <Link href="/" className="text-indigo-200 text-sm hover:text-white">CommissionDesk</Link>
            <span className="text-indigo-200 text-xs bg-indigo-700 px-3 py-1 rounded-full">Read-only · Magic Link</span>
          </div>
          <h1 className="text-2xl font-bold mb-1">Hi {firstName} 👋</h1>
          <p className="text-indigo-200">Here&apos;s your {period} commission statement</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-400 mb-1">Deals Closed</p>
            <p className="text-2xl font-bold text-gray-900">{summary.dealsClosed}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-400 mb-1">Total Earned</p>
            <p className="text-2xl font-bold text-gray-900">{fmt(summary.totalEarned)}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-400 mb-1">Paid</p>
            <p className="text-2xl font-bold text-green-600">{fmt(summary.totalPaid)}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-400 mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{fmt(summary.totalPending)}</p>
          </div>
        </div>

        {/* Disputed Banner */}
        {summary.totalDisputed > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <p className="font-semibold text-red-800 mb-1">🚨 {fmt(summary.totalDisputed)} in dispute</p>
            <p className="text-red-600 text-sm">One or more of your deals has a disputed commission. Your manager has been notified. Contact them to resolve.</p>
          </div>
        )}

        {/* Quota Attainment */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-medium text-gray-900">Quota Attainment</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {rep.quotaType === 'demos'
                  ? `${rep.quota} demos / month`
                  : `${fmt(rep.quota)} ARR quota`}
              </p>
            </div>
            <div className="text-right">
              <p className={`text-2xl font-bold ${overQuota ? 'text-green-600' : rep.attainmentPct < 50 ? 'text-red-500' : 'text-gray-900'}`}>
                {rep.attainmentPct}%
              </p>
              {overQuota && (
                <span className="text-xs bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full font-semibold">
                  ⚡ OVER QUOTA — Accelerator Active
                </span>
              )}
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${overQuota ? 'bg-green-500' : rep.attainmentPct < 50 ? 'bg-red-400' : 'bg-indigo-600'}`}
              style={{ width: `${Math.min(attainmentPct, 100)}%` }}
            />
          </div>
          {plan && (
            <p className="text-xs text-gray-400 mt-2">
              Plan: {plan.name} · {plan.description}
            </p>
          )}
        </div>

        {/* Deal Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Deal Breakdown</h2>
            <p className="text-xs text-gray-400 mt-0.5">All amounts calculated per your commission plan · Read-only view</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left text-xs text-gray-400 font-medium px-6 py-3">Deal</th>
                  <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Amount</th>
                  <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Rate</th>
                  <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Commission</th>
                  <th className="text-center text-xs text-gray-400 font-medium px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {deals.map((deal) => (
                  <tr key={deal.id} className={`hover:bg-gray-50 ${deal.status === 'DISPUTED' ? 'bg-red-50' : ''}`}>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900 text-sm">{deal.dealName}</p>
                      {deal.acceleratorApplied && (
                        <p className="text-xs text-purple-600 font-medium">⚡ Accelerator applied</p>
                      )}
                      {deal.notes && (
                        <p className="text-xs text-gray-400 mt-0.5">{deal.notes}</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right text-sm text-gray-700">{fmt(deal.amount)}</td>
                    <td className="px-4 py-4 text-right text-sm text-gray-500">
                      {rep.planId === 'plan-sdr-spif'
                        ? `$${deal.rate}/demo`
                        : `${(deal.rate * 100).toFixed(1)}%`}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-gray-900">{fmt(deal.commission)}</td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={deal.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t-2 border-gray-200 bg-gray-50">
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-sm font-semibold text-gray-700">Total</td>
                  <td className="px-4 py-4 text-right font-bold text-gray-900">{fmt(summary.totalEarned)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          This is your official commission statement for {period}, generated by CommissionDesk. 
          Questions? Contact your manager.
        </p>
      </div>
    </div>
  );
}
