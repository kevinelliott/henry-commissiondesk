import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-indigo-600">CommissionDesk</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
          <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">Demo Dashboard</Link>
          <a href="#waitlist" className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm px-4 py-1.5 rounded-full mb-8">
          <span className="text-amber-500">✦</span>
          Built for VP Sales, managers, and founders at 5–50 person teams
        </div>
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Commission tracking your<br />
          <span className="text-indigo-600">reps will trust.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Build transparent commission plans, track every deal, and give reps real-time visibility — no spreadsheets, no disputes.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="#waitlist" className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            Join the Waitlist
          </a>
          <Link href="/dashboard" className="border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl font-semibold text-lg hover:border-gray-300 hover:bg-gray-50 transition-colors">
            See Demo →
          </Link>
        </div>
        <p className="text-sm text-gray-400 mt-5">Free beta · No credit card required</p>
      </section>

      {/* Pain Point Banner */}
      <section className="bg-gray-50 border-y border-gray-100 py-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg text-gray-700 font-medium">
            "Your reps spend{' '}
            <span className="text-indigo-600 font-bold">2 hrs/week</span>{' '}
            recalculating their commissions. You spend{' '}
            <span className="text-red-500 font-bold">4 hrs/quarter</span>{' '}
            resolving disputes. CommissionDesk fixes both."
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Everything you need. Nothing you don&apos;t.</h2>
        <p className="text-gray-500 text-center mb-14">Designed for SMB sales teams that need clarity without complexity.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-gray-200 rounded-2xl p-8 hover:border-indigo-200 hover:shadow-sm transition-all">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-5">
              <span className="text-2xl">📐</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Commission Plan Builder</h3>
            <p className="text-gray-500">Build % ARR plans, tiered structures, SPIFs, and accelerators — no formulas required. Set it once, apply to your whole team.</p>
          </div>
          <div className="border border-gray-200 rounded-2xl p-8 hover:border-indigo-200 hover:shadow-sm transition-all">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-5">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-Time Deal Tracking</h3>
            <p className="text-gray-500">Log deals and watch commissions calculate instantly. Know exactly what&apos;s paid, pending, and disputed at any moment.</p>
          </div>
          <div className="border border-indigo-300 bg-indigo-50 rounded-2xl p-8 hover:shadow-sm transition-all">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-5">
              <span className="text-2xl">🔗</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Rep Transparency Portal</h3>
            <p className="text-indigo-700 font-medium text-sm mb-2">⭐ The differentiator</p>
            <p className="text-gray-600">Each rep gets a magic link — no login — to see their own commission statement in real-time, broken down by deal. Zero disputes.</p>
          </div>
          <div className="border border-gray-200 rounded-2xl p-8 hover:border-indigo-200 hover:shadow-sm transition-all">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-5">
              <span className="text-2xl">📁</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Period Close & Export</h3>
            <p className="text-gray-500">Lock a period, generate statements, and export to CSV or PDF for payroll. Close the month in minutes, not hours.</p>
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white text-center mb-10">How we compare</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-gray-400 font-medium py-3 px-4"></th>
                  <th className="text-center text-gray-400 font-medium py-3 px-4">Spiff</th>
                  <th className="text-center text-gray-400 font-medium py-3 px-4">CaptivateIQ</th>
                  <th className="text-center text-indigo-400 font-bold py-3 px-4">CommissionDesk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                <tr>
                  <td className="text-gray-300 py-4 px-4">Pricing</td>
                  <td className="text-center text-gray-400 py-4 px-4">$100/rep/mo</td>
                  <td className="text-center text-gray-400 py-4 px-4">Enterprise only</td>
                  <td className="text-center text-indigo-400 font-bold py-4 px-4">$49/mo flat ✓</td>
                </tr>
                <tr>
                  <td className="text-gray-300 py-4 px-4">Target size</td>
                  <td className="text-center text-gray-400 py-4 px-4">Mid-market+</td>
                  <td className="text-center text-gray-400 py-4 px-4">Enterprise</td>
                  <td className="text-center text-indigo-400 font-bold py-4 px-4">5–50 reps ✓</td>
                </tr>
                <tr>
                  <td className="text-gray-300 py-4 px-4">Rep transparency portal</td>
                  <td className="text-center text-gray-400 py-4 px-4">❌</td>
                  <td className="text-center text-gray-400 py-4 px-4">Partial</td>
                  <td className="text-center text-indigo-400 font-bold py-4 px-4">✅ Magic link</td>
                </tr>
                <tr>
                  <td className="text-gray-300 py-4 px-4">Setup time</td>
                  <td className="text-center text-gray-400 py-4 px-4">Weeks</td>
                  <td className="text-center text-gray-400 py-4 px-4">Months</td>
                  <td className="text-center text-indigo-400 font-bold py-4 px-4">30 minutes ✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Simple, flat pricing.</h2>
        <p className="text-gray-500 text-center mb-14">No per-rep fees. No surprises.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter */}
          <div className="border border-gray-200 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Starter</h3>
            <p className="text-gray-400 text-sm mb-6">Up to 5 reps</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">$29</span>
              <span className="text-gray-400">/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              {['Up to 5 sales reps', 'Unlimited deals', 'Rep transparency portal', 'CSV export'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-600 text-sm">
                  <span className="text-green-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#waitlist" className="block text-center border border-indigo-600 text-indigo-600 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
              Join Waitlist
            </a>
          </div>

          {/* Growth — highlighted */}
          <div className="border-2 border-indigo-600 rounded-2xl p-8 relative shadow-xl shadow-indigo-100">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs px-4 py-1 rounded-full font-semibold">
              Most Popular
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Growth</h3>
            <p className="text-gray-400 text-sm mb-6">Unlimited reps</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">$49</span>
              <span className="text-gray-400">/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              {['Unlimited sales reps', 'Unlimited deals', 'Rep transparency portal', 'CSV + PDF export', 'Period lock & close', 'Priority support'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-600 text-sm">
                  <span className="text-green-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#waitlist" className="block text-center bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
              Join Waitlist
            </a>
          </div>

          {/* Enterprise */}
          <div className="border border-gray-200 rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Enterprise</h3>
            <p className="text-gray-400 text-sm mb-6">Custom contract</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">Custom</span>
            </div>
            <ul className="space-y-3 mb-8">
              {['Everything in Growth', 'SSO & SAML', 'CRM integrations', 'Dedicated CSM', 'SLA & audit logs'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-600 text-sm">
                  <span className="text-green-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#waitlist" className="block text-center border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section id="waitlist" className="bg-indigo-600 py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Get early access.</h2>
          <p className="text-indigo-200 mb-8">Be the first to know when CommissionDesk launches. Early adopters get 3 months free.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-amber-400 hover:bg-amber-300 text-amber-900 font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap">
              Join Waitlist
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-indigo-600 font-bold">CommissionDesk</span>
          <p className="text-gray-400 text-sm">© 2026 CommissionDesk. Built for sales teams that mean business.</p>
        </div>
      </footer>
    </div>
  );
}
