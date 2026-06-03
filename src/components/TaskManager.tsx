"use client";

import React, { useState, useEffect } from "react";
import { Task } from "@/types";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { Sparkles, Calendar } from "lucide-react";

// Professional default tasks for an inspiring first-run experience
const DEFAULT_TASKS: Task[] = [
  {
    id: "default-1",
    text: "Learn state management with useState 🚀",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-2",
    text: "Explore React component architecture & modularity",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-3",
    text: "Implement persistence using useEffect & localStorage 💾",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // 1. Safe Hydration Guard: Load tasks on component mount
  useEffect(() => {
    setIsMounted(true);
    const stored = localStorage.getItem("focusflow_tasks");
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored tasks:", e);
        setTasks(DEFAULT_TASKS);
      }
    } else {
      setTasks(DEFAULT_TASKS);
    }
  }, []);

  // 2. Persistent Storage: Write tasks to localStorage whenever they change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("focusflow_tasks", JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  // Handler: Add a brand new task
  const addTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Handler: Toggle completion status
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handler: Delete task
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Get current date string
  const getFormattedDate = () => {
    const date = new Date();
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto neo-card bg-white dark:bg-zinc-900 p-6 md:p-8 animate-slide-up">
      {/* Dashboard Top Banner */}
      <div className="flex justify-between items-start gap-4 mb-6 pb-6 border-b-2 border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2 text-indigo-500 font-extrabold uppercase tracking-wider text-xs mb-1 select-none">
            <Sparkles size={14} />
            <span>Productivity Suite</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Task Dashboard
          </h2>
        </div>
        
        {/* Compact Calendar Widget */}
        <div className="flex items-center gap-2 px-3 py-1.5 neo-border bg-zinc-50 dark:bg-zinc-800/80 text-xs font-bold text-zinc-600 dark:text-zinc-300 select-none">
          <Calendar size={14} />
          <span>{getFormattedDate()}</span>
        </div>
      </div>

      {/* Task Creation Form */}
      <TaskForm onAddTask={addTask} />

      {/* Hydration Guard UI rendering */}
      {isMounted ? (
        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      ) : (
        /* Skeletons/Loading State Shell to prevent hydration layout shifting */
        <div className="flex flex-col gap-3 min-h-[200px] animate-pulse">
          <div className="h-10 bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-800" />
          <div className="h-16 bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-800" />
          <div className="h-16 bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-800" />
        </div>
      )}
    </div>
  );
}
