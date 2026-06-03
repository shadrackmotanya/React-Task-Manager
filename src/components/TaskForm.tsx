"use client";

import React, { useState } from "react";
import { Plus, AlertCircle } from "lucide-react";

interface TaskFormProps {
  onAddTask: (text: string) => void;
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Task description cannot be empty");
      // Auto-clear error after 3 seconds
      setTimeout(() => setError(null), 3000);
      return;
    }

    onAddTask(trimmedText);
    setText("");
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full mb-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="task-input" className="text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Create New Task
        </label>
        <div className="flex gap-2">
          <input
            id="task-input"
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError(null);
            }}
            placeholder="What needs to be done?..."
            className="flex-1 px-4 py-3 neo-input text-zinc-900 dark:text-zinc-100 rounded-none text-base"
          />
          <button
            type="submit"
            className="px-6 py-3 neo-btn bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-none flex items-center gap-2"
          >
            <Plus size={20} strokeWidth={2.5} />
            <span className="hidden sm:inline">Add Task</span>
          </button>
        </div>

        {/* Error validation message */}
        <div className="relative h-6 overflow-hidden">
          {error && (
            <div className="absolute inset-0 flex items-center gap-1.5 text-rose-500 dark:text-rose-400 text-sm font-semibold animate-slide-up">
              <AlertCircle size={15} strokeWidth={2.5} />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
