import { put, list, del, BlobError } from "@vercel/blob";

export type Show = { movie: string; date: string; time: string; hall: string };

export type Ticket = {
  id: string;
  show: Show;
  seats: string[];
  customer: { fullName: string; phone: string };
  total: number;
  createdAt: string;
};

const clean = (value: string) => value.trim().replace(/[^\p{L}\p{N}]+/gu, "-");

const seatPrefix = (s: Show) => `seats/${[s.movie, s.date, s.time, s.hall].map(clean).join("/")}/`;

export async function readTakenSeats(show: Show): Promise<string[]> {
  const prefix = seatPrefix(show);
  const { blobs } = await list({ prefix, limit: 1000 });
  return blobs.map((b) => b.pathname.slice(prefix.length).replace(".json", ""));
}

export async function saveBooking(data: Omit<Ticket, "id" | "createdAt">): Promise<{ ok: true; ticket: Ticket } | { ok: false; taken: string[] }> {
  const ticket: Ticket = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const prefix = seatPrefix(ticket.show);

  const results = await Promise.allSettled(
    ticket.seats.map((seat) =>
      put(`${prefix}${seat}.json`, JSON.stringify({ ticketId: ticket.id }), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: false,
      }),
    ),
  );
  const locked = results.flatMap((r) => (r.status === "fulfilled" ? [r.value.url] : []));
  const failed = results.find((r) => r.status === "rejected");

  try {
    if (failed) throw failed.reason;

    await put(`tickets/${ticket.id}.json`, JSON.stringify(ticket), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return { ok: true, ticket };
  } catch (error) {
    if (locked.length) await del(locked);

    if (error instanceof BlobError) {
      const existing = await readTakenSeats(ticket.show);
      const taken = ticket.seats.filter((s) => existing.includes(s));
      if (taken.length) return { ok: false, taken };
    }
    throw error;
  }
}
