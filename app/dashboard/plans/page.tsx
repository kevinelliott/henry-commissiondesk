import { getPlans, getReps, getPlanById } from '@/lib/data';

export default function PlansPage() {
  const plans = getPlans();
  const reps = getReps();

  const getRepsOnPlan = (planId: string) =>
    reps.filter((r) => r.planId === planId);

  const typeColors: Record<string, string> = {
    '% ARR': 'bg-indigo-100 text-indigo-700',
    '% ARR + Accelerator': 'bg-purple-100 text-purple-700',
    'SPIF': 'bg-amber-100 text-amber-700',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Commission Plans</h1>
          <p className="text-gray-500 text-sm mt-1">Active plans and their structure</p>
        </div>
        <button className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          + New Plan
        </button>
      </div>

      <div className="grid gap-6">
        {plans.map((plan) => {
          const assignedReps = getRepsOnPlan(plan.id);
          return (
            <div key={plan.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-lg font-semibold text-gray-900">{plan.name}</h2>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[plan.type] ?? 'bg-gray-100 text-gray-600'}`}>
                      {plan.type}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">{plan.description}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600 text-sm border border-gray-200 px-3 py-1.5 rounded-lg">
                  Edit
                </button>
              </div>

              {/* Plan Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">Base Rate</p>
                  <p className="font-semibold text-gray-900">
                    {plan.type === 'SPIF'
                      ? `$${plan.rate}/unit`
                      : `${(plan.rate * 100).toFixed(0)}% ARR`}
                  </p>
                </div>
                {plan.accelerator ? (
                  <>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs text-purple-400 mb-1">Accelerator</p>
                      <p className="font-semibold text-purple-700">{plan.accelerator.multiplier}x above quota</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-1">Threshold</p>
                      <p className="font-semibold text-gray-900 capitalize">{plan.accelerator.threshold}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-1">Effective Rate</p>
                      <p className="font-semibold text-gray-900">{(plan.rate * plan.accelerator.multiplier * 100).toFixed(1)}% (at accel)</p>
                    </div>
                  </>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Accelerator</p>
                    <p className="font-semibold text-gray-500">None</p>
                  </div>
                )}
              </div>

              {/* Assigned Reps */}
              <div className="flex items-center gap-2">
                <p className="text-xs text-gray-400">Assigned to:</p>
                {assignedReps.map((rep) => (
                  <span key={rep.id} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-medium">
                    {rep.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="mt-8 bg-indigo-50 border border-indigo-200 rounded-xl p-5">
        <p className="text-indigo-800 text-sm font-medium mb-1">📐 Plan Builder — Coming Soon</p>
        <p className="text-indigo-600 text-sm">
          In the full product, you&apos;ll be able to create custom plans with tiered structures, quota ramps, SPIFs, kickers, 
          and clawbacks — all without touching a spreadsheet.
        </p>
      </div>
    </div>
  );
}
