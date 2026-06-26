import Link from 'next/link';
import { Map, Search, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="flex flex-col h-full pb-16 overflow-y-auto no-scrollbar">
      <div className="px-4 pt-5 pb-3 bg-white border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
          <span className="text-indigo-600">About</span> Campus Tour
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">Your college road trip companion</p>
      </div>

      <div className="p-4 space-y-5">
        {/* Hero card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white">
          <div className="text-4xl mb-3">🎓</div>
          <h2 className="text-xl font-black mb-2">Your College Journey Starts Here</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            Campus Tour helps students in 9th–12th grade explore top four-year colleges along the East Coast corridor from Atlanta to New York. Discover schools, check admission requirements, explore programs and athletics, and log your campus visits.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wide">How It Works</h2>
          {[
            { icon: Map, color: 'text-indigo-600 bg-indigo-50', title: 'Explore the Map', desc: 'See all colleges across the corridor on an interactive map. Use your GPS to find schools near you.' },
            { icon: Search, color: 'text-emerald-600 bg-emerald-50', title: 'Search & Filter', desc: 'Search by school name, program, city, or sport. Filter by state, public/private, or NCAA division.' },
            { icon: Star, color: 'text-amber-600 bg-amber-50', title: 'Log Your Visits', desc: 'After visiting a campus, log your rating, notes, pros, and cons. Compare up to 3 schools side by side.' },
          ].map(({ icon: Icon, color, title, desc }) => (
            <div key={title} className="flex gap-3 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Corridor info */}
        <div className="bg-amber-50 border border-amber-100 rounded-3xl p-4">
          <h3 className="font-bold text-amber-900 text-sm mb-2">States Covered</h3>
          <div className="flex flex-wrap gap-2">
            {['Georgia', 'South Carolina', 'North Carolina', 'Virginia', 'Maryland', 'Washington DC', 'Delaware', 'New Jersey', 'New York'].map((s) => (
              <span key={s} className="bg-white border border-amber-200 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">{s}</span>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-gray-50 rounded-2xl p-4 text-xs text-gray-400 space-y-1">
          <p className="font-semibold text-gray-500">Data Notice</p>
          <p>Admission rates, SAT/ACT ranges, tuition costs, and enrollment figures are approximate and change year to year. Always verify current information on each school&apos;s official website before applying.</p>
        </div>

        <Link href="/" className="block bg-indigo-600 text-white text-center font-bold text-sm py-4 rounded-2xl hover:bg-indigo-700 transition-colors">
          Start Exploring Schools →
        </Link>
      </div>
    </main>
  );
}
