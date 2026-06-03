"use client";

import TaskManager from "@/components/TaskManager";
import { CheckSquare, Info, Github, Cpu, Layout, Save } from "lucide-react";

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
          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center neo-btn hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <Github size={18} />
          </a>
        </div>
      </header>

      {/* Main Work Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col gap-8 md:gap-12">
        {/* Decorative Headline Hero Card */}
        <section className="neo-card bg-indigo-50 dark:bg-zinc-900/40 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/50 px-2.5 py-1 border border-indigo-200 dark:border-indigo-800">
              State & Architecture Assignment
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
              React State Management Showcase
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
              Welcome to FocusFlow! This task manager demonstrates core React capabilities: managing dynamic lists using array states, modular component nesting, user input validations, and high-fidelity hydration persistence.
            </p>
          </div>
          
          {/* Conceptual Tech Badges */}
          <div className="flex flex-wrap gap-2 md:max-w-[280px]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 neo-border bg-white dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <Cpu size={12} className="text-indigo-500" />
              <span>useState</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 neo-border bg-white dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <Layout size={12} className="text-emerald-500" />
              <span>Modular Props</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 neo-border bg-white dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <Save size={12} className="text-amber-500" />
              <span>useEffect</span>
            </div>
          </div>
        </section>

        {/* Central Dashboard Task Manager */}
        <section className="w-full">
          <TaskManager />
        </section>

        {/* Technical Pedagogy Details / Instructors Corner */}
        <section className="neo-card bg-zinc-900 text-zinc-50 dark:bg-zinc-950 dark:border-zinc-800 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
          <div className="flex h-12 w-12 items-center justify-center shrink-0 border-2 border-white bg-indigo-500 text-white neo-shadow-sm select-none">
            <Info size={22} strokeWidth={2.5} />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <h3 className="text-lg font-black tracking-tight text-white">
                Under the Hood: Technical Concepts Learned
              </h3>
              <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest mt-0.5">
                For Students and Instructors
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-indigo-400">1. State Arrays</h4>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                  Managed dynamic lists using an array state inside `useState`. Learnt to update arrays immutably via the spread operator and `.filter()` / `.map()`.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-emerald-400">2. Hydration Safeguards</h4>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                  Circumvented Server-Side Rendering (SSR) hydration mismatches in Next.js by deferring `localStorage` retrieval until the component mounts.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-amber-400">3. Component Modularity</h4>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                  Decoupled structural responsibilities by nesting specific, atomic components (`TaskForm`, `TaskList`, `TaskItem`) under a container (`TaskManager`).
                </p>
              </div>
            </div>
          </div>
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
