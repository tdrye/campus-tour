'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, Search, BookOpen, Star } from 'lucide-react';

const links = [
  { href: '/', label: 'Explore', icon: Map },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/visits', label: 'My Visits', icon: Star },
  { href: '/about', label: 'About', icon: BookOpen },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 flex items-center justify-around pb-safe">
      {links.map(({ href, label, icon: Icon }) => {
        const active = path === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-0.5 py-2 px-4 min-w-[64px] transition-colors ${
              active ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            <Icon className="w-6 h-6" strokeWidth={active ? 2.5 : 1.8} />
            <span className={`text-[11px] font-medium ${active ? 'text-indigo-600' : ''}`}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
