import { getDeals, getReps, getPeriod } from '@/lib/data';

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

export default function DealsPage() {
  const deals = getDeals();
  const reps = getReps();
  const period = getPeriod();

  const repMap = Object.fromEntries(reps.map((r) => [r.id, r]));

  const sorted = [...deals].sort((a, b) => new Date(b.closedDate).getTime() - new Date(a.closedDate).getTime());

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Deal Log</h1>
          <p className="text-gray-500 text-sm mt-1">All deals · {period}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">
            Export CSV
          </button>
          <button className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            + Add Deal
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left text-xs text-gray-400 font-medium px-6 py-3">Deal</th>
                <th className="text-left text-xs text-gray-400 font-medium px-4 py-3">Rep</th>
                <th className="text-left text-xs text-gray-400 font-medium px-4 py-3">Closed</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Deal Amount</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Rate</th>
                <th className="text-right text-xs text-gray-400 font-medium px-4 py-3">Commission</th>
                <th className="text-center text-xs text-gray-400 font-medium px-6 py-3">Status</th>
                <th className="text-left text-xs text-gray-400 font-medium px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sorted.map((deal) => {
                const rep = repMap[deal.repId];
                const isOverdue = deal.status === 'PENDING' && deal.daysOld > 15;
                return (
                  <tr key={deal.id} className={`hover:bg-gray-50 ${deal.status === 'DISPUTED' ? 'bg-red-50' : ''}`}>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{deal.dealName}</p>
                        {deal.acceleratorApplied && (
                          <span className="text-xs text-purple-600 font-medium">⚡ Accelerator applied</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-xs font-semibold">
                          {rep?.name.split(' ').map((n) => n[0]).join('') ?? '?'}
                        </div>
                        <span className="text-sm text-gray-700">{rep?.name ?? 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm text-gray-700">{deal.closedDate}</p>
                      {isOverdue && (
                        <p className="text-xs text-amber-600">⚠️ {deal.daysOld}d ago</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right text-sm text-gray-700">{fmt(deal.amount)}</td>
                    <td className="px-4 py-4 text-right text-sm text-gray-500">
                      {deal.repId === 'rep-sam'
                        ? `$${deal.rate}/demo`
                        : `${(deal.rate * 100).toFixed(1)}%`}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-gray-900">{fmt(deal.commission)}</td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={deal.status} />
                    </td>
                    <td className="px-4 py-4">
                      {deal.notes && (
                        <p className="text-xs text-gray-400 max-w-xs">{deal.notes}</p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="mt-4 flex items-center justify-end gap-8 text-sm text-gray-500">
        <span>{deals.length} deals total</span>
        <span>Paid: <strong className="text-green-600">{fmt(deals.filter(d => d.status === 'PAID').reduce((s, d) => s + d.commission, 0))}</strong></span>
        <span>Pending: <strong className="text-yellow-600">{fmt(deals.filter(d => d.status === 'PENDING').reduce((s, d) => s + d.commission, 0))}</strong></span>
        <span>Disputed: <strong className="text-red-600">{fmt(deals.filter(d => d.status === 'DISPUTED').reduce((s, d) => s + d.commission, 0))}</strong></span>
      </div>
    </div>
  );
}
