"use client"

import { useState } from "react";
import { DashboardNavbar } from "@/components/dashboard-navbar";
import { MonthlyView } from "@/components/calendar/monthly-view";
import { WeeklyView } from "@/components/calendar/weekly-view";
import { TodoListPanel } from "@/components/todo-list-panel";

type ViewType = "month" | "week";

export default function DashboardPage() {
  const [view, setView] = useState<ViewType>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState([
    // Example tasks - in real app, these would come from database
    {
      id: "1",
      text: "Morning meeting",
      completed: false,
      date: new Date(),
    },
  ]);

  const handleTaskToggle = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDayDoubleClick = (date: Date) => {
    // Open full-day writing mode or modal
    console.log("Open full-day view for:", date);
  };

  return (
    <div className="min-h-screen paper-bg">
      <DashboardNavbar
        view={view}
        onViewChange={setView}
        currentDate={currentDate}
        onDateChange={setCurrentDate}
      />

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Calendar Area */}
          <div className={view === "week" ? "lg:col-span-3" : "lg:col-span-4"}>
            <div className="paper-bg paper-shadow rounded-xl p-6">
              {view === "month" ? (
                <MonthlyView
                  currentDate={currentDate}
                  onDayDoubleClick={handleDayDoubleClick}
                />
              ) : (
                <WeeklyView currentDate={currentDate} />
              )}
            </div>
          </div>

          {/* Todo List Sidebar (only in week view) */}
          {view === "week" && (
            <div className="lg:col-span-1">
              <TodoListPanel tasks={tasks} onTaskToggle={handleTaskToggle} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

