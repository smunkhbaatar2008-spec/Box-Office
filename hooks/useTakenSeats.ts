import { useEffect, useState } from "react";
import { getTakenSeats } from "@/app/actions/booking";

const NO_SEATS: string[] = [];

export const useTakenSeats = (movie: string, date: string, time: string | null, hall: string, refresh: boolean) => {
  const [booked, setBooked] = useState({ key: "", seats: NO_SEATS });
  const key = `${movie}|${date}|${time}|${hall}`;

  useEffect(() => {
    if (!time) return;
    getTakenSeats({ movie, date, time, hall })
      .then((seats) => setBooked({ key, seats }))
      .catch(console.error);
  }, [movie, date, time, hall, key, refresh]);

  return booked.key === key ? booked.seats : NO_SEATS;
};
