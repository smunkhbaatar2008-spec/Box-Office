"use server";

import { readTakenSeats, saveBooking, type Show, type Ticket } from "@/lib/booking";

const MAX_SEATS = 8;

export async function getTakenSeats(show: Show) {
  return readTakenSeats(show);
}

export async function createBooking(data: Omit<Ticket, "id" | "createdAt">) {
  const { seats, customer, show } = data;
  const validSeats = seats.length > 0 && seats.length <= MAX_SEATS && new Set(seats).size === seats.length && seats.every((s) => /^[A-Za-z0-9-]{1,8}$/.test(s));

  if (!validSeats || !customer.fullName || !customer.phone || Object.values(show).some((v) => !v)) {
    throw new Error("Захиалгын мэдээлэл буруу байна");
  }
  return saveBooking(data);
}
