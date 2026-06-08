import type { Metadata } from 'next';
import Link from 'next/link';
import PokeSearcher from '@/components/PokeSearcher';

export const metadata: Metadata = {
  title: 'Poké-Searcher | FocusFlow',
  description:
    'Search for any Pokémon by name and instantly see its sprite, height, weight, and type(s) — powered by the PokéAPI.',
};

export default function PokeSearcherPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      {/* Minimal Header */}
      <header className="w-full py-4 px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <h1 className="text-sm font-bold uppercase tracking-widest text-zinc-500">
            Poké-Searcher
          </h1>
          <Link
            href="/"
            className="text-xs font-semibold text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            ← Back
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        <PokeSearcher />
      </main>

      {/* Footer */}
      <footer className="w-full py-4 px-6 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-center text-xs text-zinc-400 mt-auto">
        Powered by PokéAPI · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
