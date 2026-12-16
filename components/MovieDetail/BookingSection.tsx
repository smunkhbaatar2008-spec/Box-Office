"use client";

import { useState } from "react";
import { usePickMoment } from "@/hooks/hook";
import { useTakenSeats } from "@/hooks/useTakenSeats";
import { MovieDetailDateTime } from "./MovieDetailDateTime";
import { SeatSection } from "./SeatSection";

type BookingSectionProps = {
  hall: string;
  times: string[];
  movieTitle: string;
};

export const BookingSection = ({ hall, times, movieTitle }: BookingSectionProps) => {
  const moment = usePickMoment();
  const { selectedDate, selectedTime } = moment;
  const [refresh, setRefresh] = useState(0);

  const takenSeats = useTakenSeats(movieTitle, selectedDate, selectedTime, hall, refresh);

  const dateLabel = new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="flex flex-col gap-12">
      <MovieDetailDateTime times={times} {...moment} />
      <SeatSection
        key={`${selectedDate}-${selectedTime}`}
        movieTitle={movieTitle}
        movie={movieTitle}
        hall={hall}
        date={selectedDate}
        dateLabel={dateLabel}
        time={selectedTime}
        takenSeats={takenSeats}
        onSeatsChanged={() => setRefresh((n) => n + 1)}
      />
    </div>
  );
};
