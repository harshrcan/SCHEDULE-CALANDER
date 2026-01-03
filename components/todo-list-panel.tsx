"use client"

import { useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  date: Date;
}

interface TodoListPanelProps {
  tasks: Task[];
  onTaskToggle?: (taskId: string) => void;
  className?: string;
}

export function TodoListPanel({
  tasks,
  onTaskToggle,
  className = "",
}: TodoListPanelProps) {
  const [filter, setFilter] = useState<"all" | "today" | "pending">("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "today") {
      const today = new Date();
      return (
        task.date.getDate() === today.getDate() &&
        task.date.getMonth() === today.getMonth() &&
        task.date.getFullYear() === today.getFullYear()
      );
    }
    if (filter === "pending") {
      return !task.completed;
    }
    return true;
  });

  const todayTasks = tasks.filter((task) => {
    const today = new Date();
    return (
      task.date.getDate() === today.getDate() &&
      task.date.getMonth() === today.getMonth() &&
      task.date.getFullYear() === today.getFullYear()
    );
  });

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className={cn("paper-bg paper-shadow rounded-xl p-4 space-y-4", className)}>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold handwritten">To-Do List</h3>
        <div className="flex gap-2 text-sm">
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "px-3 py-1 rounded-md transition-colors",
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            )}
          >
            All
          </button>
          <button
            onClick={() => setFilter("today")}
            className={cn(
              "px-3 py-1 rounded-md transition-colors",
              filter === "today"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            )}
          >
            Today ({todayTasks.length})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={cn(
              "px-3 py-1 rounded-md transition-colors",
              filter === "pending"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            )}
          >
            Pending ({pendingCount})
          </button>
        </div>
      </div>

      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {filteredTasks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No tasks yet. Start writing to create tasks!
          </p>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-start gap-3 p-2 rounded-md hover:bg-secondary/50 transition-colors",
                task.completed && "opacity-60"
              )}
            >
              <button
                onClick={() => onTaskToggle?.(task.id)}
                className="mt-0.5 flex-shrink-0"
              >
                {task.completed ? (
                  <CheckSquare className="w-5 h-5 text-primary" />
                ) : (
                  <Square className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-sm handwritten",
                    task.completed && "line-through"
                  )}
                >
                  {task.text}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {task.date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

