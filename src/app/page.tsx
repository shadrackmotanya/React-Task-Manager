"use client";

import Link from "next/link";
import TaskManager from "@/components/TaskManager";
import { CheckSquare, Github } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      {/* Top Navigation / Brand Bar */}
      <header className="w-full py-5 px-6 border-b-2 border-zinc-950 dark:border-zinc-200 bg-white dark:bg-zinc-900 select-none">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-500 text-white border-2 border-zinc-950 dark:border-zinc-200 neo-shadow-sm">
              <CheckSquare size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight flex items-center gap-1.5 leading-none">
                FocusFlow <span className="text-xs text-indigo-500 font-extrabold px-1.5 py-0.5 border border-indigo-500">v1.0</span>
              </h1>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-0.5">
                Minimalist Workspace
              </p>
            </div>
          </div>
          
          <nav className="flex items-center gap-2">
            <Link
              href="/poke-searcher"
              className="flex items-center gap-1.5 px-3 h-9 text-xs font-bold uppercase tracking-wider neo-btn hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              🔍 Pokédex
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center neo-btn hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              <Github size={18} />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Work Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col justify-center items-center">
        {/* Central Dashboard Task Manager */}
        <section className="w-full">
          <TaskManager />
        </section>
      </main>

      {/* Styled Neo-Minimalist Footer */}
      <footer className="w-full py-6 px-6 border-t-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-center text-xs font-bold uppercase tracking-wider text-zinc-500 mt-auto select-none">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>FocusFlow // Built with Next.js App Router & Tailwind CSS</span>
          <span>© {new Date().getFullYear()} All Rights Reserved</span>
        </div>
      </footer>
    </div>
  );
}
