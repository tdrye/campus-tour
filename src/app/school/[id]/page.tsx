'use client';

import { use, useState } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink, Trophy, BookOpen, GraduationCap, Star, MapPin, Users, Globe } from 'lucide-react';
import { getSchoolById } from '@/data/schools';
import { getVisit } from '@/lib/storage';
import VisitLogger from '@/components/VisitLogger';

const TABS = ['Overview', 'Academics', 'Athletics', 'Admissions', 'Visit Log'] as const;
type Tab = typeof TABS[number];

interface Props {
  params: Promise<{ id: string }>;
}

function AdmissionStat({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="bg-gray-50 rounded-2xl p-3 text-center">
      <div className="text-lg font-black text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </div>
  );
}

export default function SchoolDetailPage({ params }: Props) {
  const { id } = use(params);
  const school = getSchoolById(id);
  if (!school) notFound();

  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('Overview');
  const existingVisit = typeof window !== 'undefined' ? getVisit(id) : null;

  return (
    <main className="flex flex-col h-full pb-16 overflow-hidden">
      {/* Hero header */}
      <div
        className="shrink-0 px-4 pt-4 pb-5 relative"
        style={{ background: `linear-gradient(135deg, ${school.primaryColor}, ${school.secondaryColor === '#FFFFFF' ? school.primaryColor + 'bb' : school.secondaryColor})` }}
      >
        <button onClick={() => router.back()} className="flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-start gap-4">
          {/* School avatar */}
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center font-black text-white text-xl border border-white/30 shrink-0">
            {school.shortName.split(' ').filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('') || school.shortName.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-black text-white leading-tight">{school.shortName}</h1>
            <p className="text-white/70 text-xs mt-0.5 line-clamp-2">{school.name}</p>
            <div className="flex items-center gap-1.5 mt-2 text-white/80 text-xs">
              <MapPin className="w-3 h-3" />
              <span>{school.city}, {school.state}</span>
              <span className="mx-1">·</span>
              <Users className="w-3 h-3" />
              <span>{school.enrollment.toLocaleString()}</span>
            </div>
          </div>
          {existingVisit && (
            <div className="shrink-0 flex items-center gap-1 bg-white/20 rounded-xl px-2 py-1">
              <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span className="text-white text-xs font-bold">{existingVisit.overallRating}/5</span>
            </div>
          )}
        </div>

        {/* Quick action buttons */}
        <div className="flex gap-2 mt-4">
          <a
            href={school.admissionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 bg-white text-gray-900 font-bold text-xs py-2.5 rounded-xl hover:bg-white/90 transition-colors"
          >
            <GraduationCap className="w-3.5 h-3.5" /> Apply Now
          </a>
          <a
            href={school.tourUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 bg-white/20 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-white/30 transition-colors border border-white/30"
          >
            <Globe className="w-3.5 h-3.5" /> Book a Tour
          </a>
          <a
            href={`https://www.google.com/maps/dir//${school.lat},${school.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 text-white font-bold text-xs py-2.5 px-3 rounded-xl hover:bg-white/30 transition-colors border border-white/30 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5" /> Directions
          </a>
        </div>
      </div>

      {/* Tab bar */}
      <div className="shrink-0 flex overflow-x-auto no-scrollbar bg-white border-b border-gray-100 px-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 px-3 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* OVERVIEW */}
        {activeTab === 'Overview' && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <AdmissionStat label="Admit Rate" value={`${school.admissionRate}%`} />
              <AdmissionStat label="SAT Range" value={`${school.satLow}–${school.satHigh}`} />
              <AdmissionStat label="Avg GPA" value={school.gpaAvg} />
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-500" /> School Profile
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Type</span>
                  <span className="font-semibold text-gray-800 text-right max-w-[200px]">{school.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Control</span>
                  <span className="font-semibold text-gray-800 capitalize">{school.ownership}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Enrollment</span>
                  <span className="font-semibold text-gray-800">{school.enrollment.toLocaleString()} undergrad</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mascot</span>
                  <span className="font-semibold text-gray-800">{school.mascot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">In-State Tuition</span>
                  <span className="font-semibold text-gray-800">${school.inStateTuition.toLocaleString()}/yr</span>
                </div>
                {school.outStateTuition !== school.inStateTuition && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Out-of-State</span>
                    <span className="font-semibold text-gray-800">${school.outStateTuition.toLocaleString()}/yr</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Website</span>
                  <a href={school.websiteUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 flex items-center gap-1">
                    Visit Site <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Fun facts */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-4 border border-indigo-100">
              <h3 className="font-bold text-indigo-900 text-sm mb-3">Did You Know? 🎓</h3>
              <div className="space-y-3">
                {school.facts.map((fact, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{i + 1}</div>
                    <p className="text-sm text-indigo-900 leading-relaxed">{fact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ACADEMICS */}
        {activeTab === 'Academics' && (
          <div className="p-4 space-y-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Top Programs & Majors</h3>
              <div className="flex flex-wrap gap-2">
                {school.programs.map((prog, i) => (
                  <span key={i} className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {prog}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3">School Type</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{school.type}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-4 border border-emerald-100">
              <h3 className="font-bold text-emerald-900 text-sm mb-3">Cost Overview</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-emerald-700">In-State Tuition</span>
                  <span className="font-bold text-emerald-900">${school.inStateTuition.toLocaleString()}/yr</span>
                </div>
                {school.outStateTuition !== school.inStateTuition && (
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Out-of-State Tuition</span>
                    <span className="font-bold text-emerald-900">${school.outStateTuition.toLocaleString()}/yr</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-emerald-600 mt-3">* Costs are estimates. Check the school website for current figures and financial aid options.</p>
            </div>
          </div>
        )}

        {/* ATHLETICS */}
        {activeTab === 'Athletics' && (
          <div className="p-4 space-y-4">
            <div
              className="rounded-3xl p-5 text-white"
              style={{ background: `linear-gradient(135deg, ${school.primaryColor}, ${school.secondaryColor === '#FFFFFF' ? school.primaryColor + '99' : school.secondaryColor})` }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-5 h-5 text-white/80" />
                <h3 className="font-black text-lg">{school.mascot}</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-white/60 text-xs">Division</div>
                  <div className="font-bold mt-0.5">{school.ncaaDivision}</div>
                </div>
                {school.ncaaSubdivision && (
                  <div>
                    <div className="text-white/60 text-xs">Football</div>
                    <div className="font-bold mt-0.5">{school.ncaaSubdivision}</div>
                  </div>
                )}
                <div className="col-span-2">
                  <div className="text-white/60 text-xs">Conference</div>
                  <div className="font-bold mt-0.5 text-xs leading-snug">{school.ncaaConference}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Sports Offered</h3>
              <div className="flex flex-wrap gap-2">
                {school.sports.map((sport, i) => (
                  <span
                    key={i}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                      sport.includes('Football') ? 'bg-amber-100 text-amber-800' :
                      sport.includes('Basketball') ? 'bg-orange-100 text-orange-800' :
                      sport.includes('Baseball') || sport.includes('Softball') ? 'bg-green-100 text-green-800' :
                      sport.includes('Soccer') ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {sport}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ADMISSIONS */}
        {activeTab === 'Admissions' && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <AdmissionStat label="Admit Rate" value={`${school.admissionRate}%`} />
              <AdmissionStat label="Avg GPA" value={school.gpaAvg} />
              <AdmissionStat label="SAT Range" value={`${school.satLow}–${school.satHigh}`} />
              <AdmissionStat label="ACT Range" value={`${school.actLow}–${school.actHigh}`} />
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm space-y-3">
              <h3 className="font-bold text-gray-900 text-sm">What It Takes to Get In</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Admission Rate</span>
                    <span className="font-bold text-gray-800">{school.admissionRate}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${school.admissionRate}%` }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {school.admissionRate < 15 ? 'Extremely selective — apply with a very strong application' :
                     school.admissionRate < 35 ? 'Highly selective — strong grades and test scores needed' :
                     school.admissionRate < 60 ? 'Moderately selective — above-average students encouraged' :
                     'Accessible — wide range of students accepted'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-4 border border-indigo-100 space-y-2">
              <h3 className="font-bold text-indigo-900 text-sm">Quick Links</h3>
              <a href={school.admissionsUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <GraduationCap className="w-4 h-4 text-indigo-500" /> Start Your Application
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
              <a href={school.tourUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <MapPin className="w-4 h-4 text-indigo-500" /> Book a Campus Tour
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
              <a href={school.websiteUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Globe className="w-4 h-4 text-indigo-500" /> Official Website
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>
        )}

        {/* VISIT LOG */}
        {activeTab === 'Visit Log' && (
          <div className="p-4">
            <p className="text-xs text-gray-400 mb-4">Your notes are saved on this device only.</p>
            <VisitLogger
              schoolId={school.id}
              schoolName={school.name}
              schoolState={school.state}
            />
          </div>
        )}
      </div>
    </main>
  );
}
