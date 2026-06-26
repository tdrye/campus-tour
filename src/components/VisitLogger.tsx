'use client';

import { useState } from 'react';
import { Star, Plus, X, Save, Trash2 } from 'lucide-react';
import { saveVisit, getVisit, deleteVisit } from '@/lib/storage';
import type { VisitNote } from '@/lib/types';

interface Props {
  schoolId: string;
  schoolName: string;
  schoolState: string;
  onSaved?: () => void;
}

export default function VisitLogger({ schoolId, schoolName, schoolState, onSaved }: Props) {
  const existing = typeof window !== 'undefined' ? getVisit(schoolId) : null;
  const [rating, setRating] = useState(existing?.overallRating ?? 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [visitDate, setVisitDate] = useState(existing?.visitDate ?? '');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [pros, setPros] = useState<string[]>(existing?.pros ?? []);
  const [cons, setCons] = useState<string[]>(existing?.cons ?? []);
  const [newPro, setNewPro] = useState('');
  const [newCon, setNewCon] = useState('');
  const [saved, setSaved] = useState(false);

  const addPro = () => {
    if (!newPro.trim()) return;
    setPros((p) => [...p, newPro.trim()]);
    setNewPro('');
  };
  const addCon = () => {
    if (!newCon.trim()) return;
    setCons((c) => [...c, newCon.trim()]);
    setNewCon('');
  };

  const handleSave = () => {
    const note: VisitNote = {
      schoolId, schoolName, schoolState,
      visitDate, overallRating: rating, notes, pros, cons,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveVisit(note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    onSaved?.();
  };

  const handleDelete = () => {
    if (confirm('Delete this visit log?')) {
      deleteVisit(schoolId);
      setRating(0); setVisitDate(''); setNotes(''); setPros([]); setCons([]);
      onSaved?.();
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900 text-base">My Campus Visit</h3>
        {existing && (
          <button onClick={handleDelete} className="text-red-400 hover:text-red-600 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Date */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Visit Date</label>
        <input
          type="date"
          value={visitDate}
          onChange={(e) => setVisitDate(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
        />
      </div>

      {/* Rating */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Overall Vibe</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHoverRating(n)}
              onMouseLeave={() => setHoverRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-8 h-8 transition-colors ${
                  n <= (hoverRating || rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                }`}
              />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-2 self-center text-sm text-gray-500">
              {['', 'Not for me', 'It was okay', 'Pretty cool!', 'Really loved it!', 'Dream school!'][rating]}
            </span>
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">My Impressions</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What did you think of the campus? The people? The vibe?"
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent resize-none h-24"
        />
      </div>

      {/* Pros */}
      <div>
        <label className="block text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">Loved It</label>
        <div className="space-y-1.5 mb-2">
          {pros.map((pro, i) => (
            <div key={i} className="flex items-center gap-2 bg-emerald-50 rounded-xl px-3 py-2">
              <span className="text-emerald-500 text-sm">+</span>
              <span className="text-sm text-emerald-800 flex-1">{pro}</span>
              <button onClick={() => setPros((p) => p.filter((_, j) => j !== i))}>
                <X className="w-3.5 h-3.5 text-emerald-400 hover:text-emerald-600" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={newPro}
            onChange={(e) => setNewPro(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPro()}
            placeholder="Add a pro..."
            className="flex-1 border border-emerald-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
          <button onClick={addPro} className="bg-emerald-500 text-white rounded-xl px-3 py-2 hover:bg-emerald-600 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cons */}
      <div>
        <label className="block text-xs font-semibold text-rose-500 uppercase tracking-wide mb-2">Didn't Love</label>
        <div className="space-y-1.5 mb-2">
          {cons.map((con, i) => (
            <div key={i} className="flex items-center gap-2 bg-rose-50 rounded-xl px-3 py-2">
              <span className="text-rose-400 text-sm">−</span>
              <span className="text-sm text-rose-800 flex-1">{con}</span>
              <button onClick={() => setCons((c) => c.filter((_, j) => j !== i))}>
                <X className="w-3.5 h-3.5 text-rose-400 hover:text-rose-600" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={newCon}
            onChange={(e) => setNewCon(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCon()}
            placeholder="Add a con..."
            className="flex-1 border border-rose-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-200"
          />
          <button onClick={addCon} className="bg-rose-400 text-white rounded-xl px-3 py-2 hover:bg-rose-500 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
          saved ? 'bg-emerald-500 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
        }`}
      >
        <Save className="w-4 h-4" />
        {saved ? 'Saved!' : 'Save Visit Log'}
      </button>
    </div>
  );
}
