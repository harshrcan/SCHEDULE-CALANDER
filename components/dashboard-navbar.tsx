"use client"

import { Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardNavbarProps {
  view: "month" | "week";
  onViewChange: (view: "month" | "week") => void;
  currentDate: Date;
  onDateChange: (date: Date) => void;
}

export function DashboardNavbar({
  view,
  onViewChange,
  currentDate,
  onDateChange,
}: DashboardNavbarProps) {
  const monthYear = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const goToPrevious = () => {
    const newDate = new Date(currentDate);
    if (view === "month") {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setDate(newDate.getDate() - 7);
    }
    onDateChange(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(currentDate);
    if (view === "month") {
      newDate.setMonth(newDate.getMonth() + 1);
    } else {
      newDate.setDate(newDate.getDate() + 7);
    }
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  return (
    <nav className="border-b border-gray-200/50 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            <span className="text-xl font-semibold handwritten">Schedule Calendar</span>
          </div>

          {/* Date Navigation */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={goToPrevious}>
                ←
              </Button>
              <Button variant="ghost" onClick={goToToday}>
                Today
              </Button>
              <Button variant="ghost" size="icon" onClick={goToNext}>
                →
              </Button>
              <span className="text-lg font-medium handwritten min-w-[200px] text-center">
                {monthYear}
              </span>
            </div>

            {/* View Toggle */}
            <div className="flex gap-1 paper-bg rounded-lg p-1">
              <button
                onClick={() => onViewChange("month")}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  view === "month"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
              >
                Month
              </button>
              <button
                onClick={() => onViewChange("week")}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  view === "week"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
              >
                Week
              </button>
            </div>

            {/* Profile */}
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

