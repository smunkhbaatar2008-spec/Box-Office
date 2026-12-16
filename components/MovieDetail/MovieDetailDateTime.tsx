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
          <span className="flex size-8 items-center justify-center rounded-full bg-[#F5F5F5] text-xs font-semibold text-[#171717] dark:bg-[#262626] dark:text-[#D4D4D4]">01</span>
          <h2 className="text-xl font-semibold">Pick your moment</h2>
        </div>
        <span className="text-xs text-[#737373] dark:text-[#A1A1A1]">{TIMEZONE}</span>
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
                ? "border-[#171717] bg-[#171717] text-white dark:border-[#E5E5E5] dark:bg-[#E5E5E5] dark:text-[#171717]"
                : "border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#171717] dark:hover:bg-[#262626]",
            )}
          >
            <span className={cn("text-xs font-semibold uppercase", selectedDate === day.key ? "text-[#A1A1A1] dark:text-[#737373]" : "text-[#737373] dark:text-[#A1A1A1]")}>{day.weekday}</span>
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
                  ? "border-[#171717] bg-[#171717] text-white dark:border-[#E5E5E5] dark:bg-[#E5E5E5] dark:text-[#171717]"
                  : "border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-[#171717] dark:hover:bg-[#262626]",
                started && "cursor-not-allowed text-[#A3A3A3] hover:bg-white dark:text-[#525252] dark:hover:bg-[#171717]",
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
