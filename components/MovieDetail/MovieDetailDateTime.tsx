"use client";

import { cn } from "@/lib/utils";
import { TIMEZONE, usePickMoment } from "@/hooks/hook";

type PickMomentProps = {
  times: string[];
} & Pick<ReturnType<typeof usePickMoment>, "days" | "selectedDate" | "selectedTime" | "isStarted" | "pickDate" | "pickTime">;

export const MovieDetailDateTime = ({ times, days, selectedDate, selectedTime, isStarted, pickDate, pickTime }: PickMomentProps) => {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-600">01</span>
          <h2 className="text-xl font-semibold">Pick your moment</h2>
        </div>
        <span className="text-xs text-zinc-500">{TIMEZONE}</span>
      </div>

      <div className="flex flex-wrap gap-3">
        {days.map((day) => (
          <button
            key={day.key}
            type="button"
            onClick={() => pickDate(day.key)}
            className={cn(
              "flex min-w-22 cursor-pointer flex-col items-center gap-1 rounded-xl border px-4 py-3 transition-colors",
              selectedDate === day.key
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-zinc-900"
                : "border-zinc-200 hover:bg-[#1717171A]/50",
            )}
          >
            <span
              className={cn(
                "text-xs font-semibold uppercase",
                selectedDate === day.key ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500",
              )}
            >
              {day.weekday}
            </span>
            <span className="text-sm font-bold">{day.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {times.map((time) => {
          const started = isStarted(time);
          return (
            <button
              key={time}
              type="button"
              disabled={started}
              onClick={() => pickTime(time)}
              className={cn(
                "cursor-pointer rounded-xl border px-4 py-3 text-sm font-semibold transition-colors",
                selectedTime === time
                  ? "border-zinc-900 bg-zinc-900 text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-zinc-900"
                  : "border-zinc-200 hover:bg-[#1717171A]/50",
                started && "cursor-not-allowed text-zinc-400 hover:bg-transparent",
              )}
            >
              {time}
              {started && <span className="ml-2 text-xs font-normal">Started</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
};