import { useState } from "react";

export const TIMEZONE = "Asia/Ulaanbaatar";

const DAY_MS = 24 * 60 * 60 * 1000;

const getDays = () => {
  const now = new Date();

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getTime() + i * DAY_MS);

    return {
      key: d.toLocaleDateString("en-CA", { timeZone: TIMEZONE }),
      weekday:
        i === 0
          ? "Today"
          : i === 1
            ? "Tomorrow"
            : d.toLocaleDateString("en-US", {
                weekday: "short",
                timeZone: TIMEZONE,
              }),
      label: d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: TIMEZONE,
      }),
    };
  });
};

const getNowTime = () =>
  new Date().toLocaleTimeString("en-GB", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
  });

export const usePickMoment = (onChange?: (date: string, time: string | null) => void) => {
  const [days] = useState(getDays);
  const [selectedDate, setSelectedDate] = useState(days[0].key);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const isToday = selectedDate === days[0].key;

  const isStarted = (time: string) => isToday && time <= getNowTime();

  const pickDate = (date: string) => {
    setSelectedDate(date);
    setSelectedTime(null);
    onChange?.(date, null);
  };

  const pickTime = (time: string) => {
    if (isStarted(time)) return;
    setSelectedTime(time);
    onChange?.(selectedDate, time);
  };

  return {
    days,
    selectedDate,
    selectedTime,
    isStarted,
    pickDate,
    pickTime,
  };
};
