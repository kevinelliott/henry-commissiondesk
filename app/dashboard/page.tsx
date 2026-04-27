import { getDashboardSummary, getReps, getDeals, hasPendingOverdue, getPeriod } from '@/lib/data';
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

export default function DashboardPage() {
  const period = getPeriod();
  const summary = getDashboardSummary();
  const reps = getReps();
  const deals = getDeals();

  // Build per-rep stats
  const repStats = reps.map((rep) => {
    const repDeals = deals.filter((d) => d.repId === rep.id);
    const earned = repDeals.reduce((s, d) => s + d.commission, 0);
    const statuses = repDeals.map((d) => d.status);
    const hasDisputed = statuses.includes('DISPUTED');
    const hasPending = statuses.includes('PENDING');
    const overdue = hasPendingOverdue(rep.id);
    let topStatus: string;
    if (hasDisputed) topStatus = 'DISPUTED';
    else if (hasPending) topStatus = 'PENDING';
    else topStatus = 'PAID';
    return { rep, repDeals, earned, topStatus, overdue };
  });

  const overdueReps = repStats.filter((r) => r.overdue);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Period: {period}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="border border-gray-200 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">This Month</button>
          <button className="border border-gray-200 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">This Quarter</button>
        </div>
      </div>

      {/* Action Required Callout */}
      {overdueReps.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <span className="text-amber-500 text-lg mt-0.5">⚠️</span>
          <div>
            <p className="font-semibold text-amber-800">Action Required</p>
            <p className="text-amber-700 text-sm mt-0.5">
              {overdueReps.map((r) => r.rep.name).join(', ')} {overdueReps.length === 1 ? 'has' : 'have'} pending approvals older than 15 days.{' '}
              <Link href="/dashboard/deals" className="underline font-medium">Review deals →</Link>
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Total Commissions</p>
          <p className="text-2xl font-bold text-gray-900">{fmt(summary.totalCommissions)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Paid</p>
          <p className="text-2xl font-bold text-green-600">{fmt(summary.paid)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{fmt(summary.pending)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Disputed</p>
          <p className="text-2xl font-bold text-red-600">{fmt(summary.disputed)}</p>
        </div>
      </div>

      {/* Rep Leaderboard */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Rep Leaderboard — {period}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs text-gray-400 font-medium px-6 py-3">Rep</th>
                <th className="text-left text-xs text-gray-400 font-medium px-4 py-3">Role</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Deals</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Attainment</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Commission</th>
                <th className="text-center text-xs text-gray-400 font-medium px-6 py-3">Status</th>
                <th className="text-center text-xs text-gray-400 font-medium px-6 py-3">Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {repStats
                .sort((a, b) => b.earned - a.earned)
                .map(({ rep, repDeals, earned, topStatus, overdue }) => (
                  <tr key={rep.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-sm font-semibold">
                          {rep.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{rep.name}</p>
                          {overdue && (
                            <p className="text-xs text-amber-600">⚠️ Pending &gt;15 days</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{rep.role}</td>
                    <td className="px-4 py-4 text-right text-sm text-gray-700">{repDeals.length}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className={`text-sm font-semibold ${rep.attainmentPct >= 100 ? 'text-green-600' : rep.attainmentPct < 50 ? 'text-red-500' : 'text-gray-700'}`}>
                          {rep.attainmentPct}%
                        </span>
                        {rep.attainmentPct >= 100 && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">OVER QUOTA</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-gray-900">{fmt(earned)}</td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={topStatus} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        href={`/rep/${rep.token}`}
                        className="text-indigo-600 text-xs font-medium hover:underline"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
