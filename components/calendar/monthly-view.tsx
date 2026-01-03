"use client"

import { useState, useMemo } from "react";
import { HandwritingCanvas } from "@/components/handwriting-canvas";
import { cn } from "@/lib/utils";

interface DayData {
  date: Date;
  canvasData?: string;
  tasks?: string[];
}

interface MonthlyViewProps {
  currentDate: Date;
  onDayClick?: (date: Date) => void;
  onDayDoubleClick?: (date: Date) => void;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthlyView({
  currentDate,
  onDayClick,
  onDayDoubleClick,
}: MonthlyViewProps) {
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [dayData, setDayData] = useState<Map<string, DayData>>(new Map());

  // Generate calendar grid
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // First day of month
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Start from the first Sunday before or on the first day
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());

    // End on the last Saturday after or on the last day
    const endDate = new Date(lastDay);
    const daysToAdd = 6 - endDate.getDay();
    endDate.setDate(endDate.getDate() + daysToAdd);

    const days: Date[] = [];
    const current = new Date(startDate);

    while (current <= endDate) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return days;
  }, [currentDate]);

  const handleDayClick = (date: Date) => {
    setSelectedDay(date);
    onDayClick?.(date);
  };

  const handleDayDoubleClick = (date: Date) => {
    onDayDoubleClick?.(date);
  };

  const handleCanvasSave = (date: Date, data: string) => {
    const dateKey = date.toISOString().split("T")[0];
    setDayData((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(dateKey) || { date, canvasData: "", tasks: [] };
      newMap.set(dateKey, { ...existing, canvasData: data });
      return newMap;
    });
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="w-full">
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {DAYS.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((date, index) => {
          const dateKey = date.toISOString().split("T")[0];
          const data = dayData.get(dateKey);
          const isCurrent = isCurrentMonth(date);
          const isTodayDate = isToday(date);

          return (
            <div
              key={index}
              className={cn(
                "day-cell",
                !isCurrent && "opacity-40",
                isTodayDate && "ring-2 ring-primary/30",
                selectedDay?.toISOString().split("T")[0] === dateKey && "active"
              )}
              onClick={() => handleDayClick(date)}
              onDoubleClick={() => handleDayDoubleClick(date)}
            >
              {/* Date number */}
              <div
                className={cn(
                  "text-sm font-medium mb-1",
                  isTodayDate && "text-primary font-bold"
                )}
              >
                {date.getDate()}
              </div>

              {/* Handwriting canvas */}
              <div className="flex-1 min-h-[80px]">
                <HandwritingCanvas
                  width={120}
                  height={80}
                  canvasData={data?.canvasData}
                  onSave={(data) => handleCanvasSave(date, data)}
                  className="w-full h-full"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

