import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold text-indigo-600">CommissionDesk</Link>
          <div className="flex items-center gap-1">
            <Link href="/dashboard" className="px-4 py-2 text-sm rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition-colors">
              Overview
            </Link>
            <Link href="/dashboard/plans" className="px-4 py-2 text-sm rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition-colors">
              Plans
            </Link>
            <Link href="/dashboard/deals" className="px-4 py-2 text-sm rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition-colors">
              Deals
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">Demo Mode</span>
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">M</div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}
