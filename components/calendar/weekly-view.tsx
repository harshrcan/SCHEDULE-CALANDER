"use client"

import { useState, useMemo } from "react";
import { HandwritingCanvas } from "@/components/handwriting-canvas";
import { cn } from "@/lib/utils";

interface TimeSlotData {
  time: string;
  canvasData?: string;
}

interface DayData {
  date: Date;
  timeSlots: Map<string, TimeSlotData>;
}

interface WeeklyViewProps {
  currentDate: Date;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 6 AM to 11 PM

export function WeeklyView({ currentDate }: WeeklyViewProps) {
  const [dayData, setDayData] = useState<Map<string, DayData>>(new Map());

  // Get the week dates
  const weekDates = useMemo(() => {
    const dates: Date[] = [];
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(date.getDate() + i);
      dates.push(date);
    }

    return dates;
  }, [currentDate]);

  const handleCanvasSave = (date: Date, time: string, data: string) => {
    const dateKey = date.toISOString().split("T")[0];
    setDayData((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(dateKey) || {
        date,
        timeSlots: new Map(),
      };

      const newTimeSlots = new Map(existing.timeSlots);
      newTimeSlots.set(time, { time, canvasData: data });

      newMap.set(dateKey, { ...existing, timeSlots: newTimeSlots });
      return newMap;
    });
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
    <div className="w-full overflow-x-auto">
      <div className="flex min-w-full">
        {/* Time column */}
        <div className="w-20 flex-shrink-0">
          <div className="h-12 border-b border-gray-200/50"></div>
          {HOURS.map((hour) => (
            <div
              key={hour}
              className="h-24 border-b border-gray-200/30 text-xs text-muted-foreground px-2 py-1"
            >
              {hour === 12 ? "12 PM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
            </div>
          ))}
        </div>

        {/* Day columns */}
        {weekDates.map((date, dayIndex) => {
          const dateKey = date.toISOString().split("T")[0];
          const data = dayData.get(dateKey);
          const isTodayDate = isToday(date);

          return (
            <div key={dayIndex} className="flex-1 min-w-[150px] border-l border-gray-200/50">
              {/* Day header */}
              <div
                className={cn(
                  "h-12 border-b border-gray-200/50 p-2 text-center",
                  isTodayDate && "bg-primary/10 ring-2 ring-primary/20"
                )}
              >
                <div className="text-xs text-muted-foreground">{DAYS[dayIndex]}</div>
                <div
                  className={cn(
                    "text-sm font-medium",
                    isTodayDate && "text-primary font-bold"
                  )}
                >
                  {date.getDate()}
                </div>
              </div>

              {/* Time slots */}
              {HOURS.map((hour) => {
                const timeKey = `${hour}:00`;
                const timeSlotData = data?.timeSlots.get(timeKey);

                return (
                  <div
                    key={hour}
                    className="h-24 border-b border-gray-200/30 p-1 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="w-full h-full">
                      <HandwritingCanvas
                        width={140}
                        height={90}
                        canvasData={timeSlotData?.canvasData}
                        onSave={(canvasData) =>
                          handleCanvasSave(date, timeKey, canvasData)
                        }
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

