"use server";

import { readTakenSeats, saveBooking, type Show } from "@/lib/booking";
import { MAX_SEATS, isValidSeat, priceForSeat } from "@/lib/seats";
import { timingSafeEqual } from "crypto";
import { readTicket, saveCheckIn } from "@/lib/booking";

const isValidShow = (show: Show) => Object.values(show).every((v) => typeof v === "string" && v.length > 0 && v.length <= 120);

export async function getTakenSeats(show: Show) {
  if (!isValidShow(show)) return [];
  return readTakenSeats(show);
}

export async function confirmBooking(input: { show: Show; seats: string[]; fullName: string; phone: string }) {
  const fullName = input.fullName.trim();
  const seats = [...new Set(input.seats)];
  const { hall } = input.show;

  if (!isValidShow(input.show)) {
    return { ok: false as const, error: "Please choose a showtime." };
  }
  if (fullName.length < 2 || fullName.length > 80) {
    return { ok: false as const, error: "Please enter your full name." };
  }
  if (!/^\d{8}$/.test(input.phone)) {
    return { ok: false as const, error: "Enter an 8-digit phone number." };
  }
  if (seats.length < 1 || seats.length > MAX_SEATS) {
    return { ok: false as const, error: `Select 1 to ${MAX_SEATS} seats.` };
  }
  if (!seats.every((seat) => isValidSeat(hall, seat))) {
    return { ok: false as const, error: "One of the selected seats does not exist." };
  }

  const total = seats.reduce((sum, seat) => sum + priceForSeat(hall, seat), 0);

  try {
    const result = await saveBooking({
      show: input.show,
      seats,
      customer: { fullName, phone: input.phone },
      total,
    });

    if (!result.ok) {
      return { ok: false as const, error: `Seat ${result.taken.join(", ")} was just taken. Please pick another.` };
    }
    return { ok: true as const, id: result.ticket.id };
  } catch {
    return { ok: false as const, error: "Could not save your booking. Please try again." };
  }
}

const pinMatches = (pin: string) => {
  const expected = process.env.STAFF_PIN ?? "";
  if (!expected || pin.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(pin), Buffer.from(expected));
};

export async function checkInTicket(id: string, pin: string) {
  if (!/^\d{4,10}$/.test(pin) || !pinMatches(pin)) {
    return { ok: false as const, error: "Incorrect staff PIN." };
  }

  const ticket = await readTicket(id);
  if (!ticket) return { ok: false as const, error: "Ticket not found." };

  const result = await saveCheckIn(id);
  if (!result.ok) return { ok: false as const, error: "This ticket was already checked in." };

  return { ok: true as const };
}
