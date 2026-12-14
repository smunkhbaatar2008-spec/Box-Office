"use client";

import { useMemo } from "react";
import { usePickMoment } from "@/hooks/hook";
import { getHall, getRows, seatId } from "@/hooks/useSeatSelection";
import { MovieDetailDateTime } from "./MovieDetailDateTime";
import { SeatSection } from "./SeatSection";

type BookingSectionProps = {
  movieId: number;
  hall: string;
  times: string[];
};

const hashSeed = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Ижил кино + өдөр + цаг = үргэлж ижил захиалагдсан суудал
const generateTakenSeats = (seedKey: string, hall: string): string[] => {
  const config = getHall(hall);
  const removed = config.removed as string[];
  const base = hashSeed(seedKey);
  const result: string[] = [];

  getRows(hall).forEach((row, r) => {
    for (let n = 1; n <= config.columns; n++) {
      const id = seatId(row, n);
      if (removed.includes(id)) continue;
      if (seededRandom(base + r * 101 + n) > 0.8) result.push(id);
    }
  });

  return result;
};

export const BookingSection = ({ movieId, hall, times }: BookingSectionProps) => {
  const moment = usePickMoment();
  const { selectedDate, selectedTime } = moment;

  const dateLabel = new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const takenSeats = useMemo(
    () => generateTakenSeats(`${movieId}-${selectedDate}-${selectedTime}`, hall),
    [movieId, selectedDate, selectedTime, hall],
  );

  return (
    <div className="flex flex-col gap-12">
      <MovieDetailDateTime times={times} {...moment} />

      <SeatSection
        key={`${selectedDate}-${selectedTime}`}
        hall={hall}
        dateLabel={dateLabel}
        time={selectedTime}
        takenSeats={takenSeats}
      />
    </div>
  );
};