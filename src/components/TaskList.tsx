"use client";

import React, { useState } from "react";
import { Task } from "@/types";
import TaskItem from "./TaskItem";
import { Inbox, ListChecks, CheckCircle2, Circle } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

type FilterType = "all" | "pending" | "completed";

export default function TaskList({ tasks, onToggleTask, onDeleteTask }: TaskListProps) {
  const [filter, setFilter] = useState<FilterType>("all");

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const pendingCount = totalCount - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="flex flex-col gap-6 w-full animate-slide-up">
      {/* Filtering Options and Stats Dashboard */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center border-b-2 border-zinc-200 dark:border-zinc-800 pb-4">
        {/* Filters */}
        <div className="flex gap-2">
          {(["all", "pending", "completed"] as FilterType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none neo-border cursor-pointer select-none focus:outline-none ${
                filter === type
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-none translate-x-[2px] translate-y-[2px]"
                  : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 neo-shadow-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              }`}
            >
              {type === "all" && `All (${totalCount})`}
              {type === "pending" && `Pending (${pendingCount})`}
              {type === "completed" && `Completed (${completedCount})`}
            </button>
          ))}
        </div>

        {/* Stats progress pill */}
        {totalCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 neo-border bg-indigo-50 dark:bg-zinc-900/50 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 select-none">
            <ListChecks size={14} />
            <span>
              {completedCount} of {totalCount} Completed (
              {Math.round((completedCount / totalCount) * 100)}%)
            </span>
          </div>
        )}
      </div>

      {/* Dynamic Task List Container */}
      <div className="flex flex-col gap-3 min-h-[200px]">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        ) : (
          /* Empty State Placeholder */
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-center gap-4 animate-slide-up">
            <div className="p-4 border-2 border-zinc-950 dark:border-zinc-200 bg-zinc-50 dark:bg-zinc-800 rounded-none">
              {filter === "completed" ? (
                <Inbox className="h-8 w-8 text-zinc-400" />
              ) : filter === "pending" ? (
                <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              ) : (
                <Inbox className="h-8 w-8 text-zinc-400" />
              )}
            </div>
            <div className="max-w-[280px]">
              <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200 mb-1">
                {filter === "all"
                  ? "No tasks listed"
                  : filter === "completed"
                  ? "No completed tasks yet"
                  : "All caught up!"}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                {filter === "all"
                  ? "Add tasks above to organize your thoughts and boost productivity."
                  : filter === "completed"
                  ? "Start checking items off your list to see them archive here!"
                  : "Enjoy the peace of mind. Or add a brand new goal to check off."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
