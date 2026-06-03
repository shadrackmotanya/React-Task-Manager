"use client";

import React from "react";
import { Task } from "@/types";
import { Trash2, Check } from "lucide-react";

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskItem({ task, onToggleTask, onDeleteTask }: TaskItemProps) {
  return (
    <div
      className={`group flex items-center justify-between p-4 neo-card transition-all duration-200 animate-slide-up hover:-translate-y-[2px] ${
        task.completed
          ? "bg-zinc-50 dark:bg-zinc-900 border-zinc-300 dark:border-zinc-800 opacity-70"
          : ""
      }`}
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        {/* Custom Custom Checkbox */}
        <button
          onClick={() => onToggleTask(task.id)}
          className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 border-zinc-950 dark:border-zinc-200 transition-all duration-150 rounded-none cursor-pointer focus:outline-none ${
            task.completed
              ? "bg-emerald-500 border-emerald-500 dark:border-emerald-500 text-white"
              : "bg-white dark:bg-zinc-800 hover:border-indigo-500"
          }`}
        >
          {task.completed && <Check size={16} strokeWidth={3} />}
        </button>

        {/* Task Text with strike-through */}
        <span
          onClick={() => onToggleTask(task.id)}
          className={`text-base font-medium select-none truncate cursor-pointer transition-all duration-300 ${
            task.completed
              ? "line-through text-zinc-400 dark:text-zinc-500"
              : "text-zinc-800 dark:text-zinc-200"
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDeleteTask(task.id)}
        className="p-2 border-2 border-transparent hover:border-zinc-950 dark:hover:border-zinc-200 text-zinc-400 hover:text-rose-500 dark:text-zinc-500 dark:hover:text-rose-400 transition-all duration-150 rounded-none cursor-pointer focus:outline-none"
        title="Delete task"
      >
        <Trash2 size={18} strokeWidth={2} className="transition-transform group-hover:scale-105" />
      </button>
    </div>
  );
}
