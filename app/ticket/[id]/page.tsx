import Image from "next/image";
import { notFound } from "next/navigation";
import { Clapperboard } from "lucide-react";
import QRCode from "qrcode";
import { readCheckIn, readTicket } from "@/lib/booking";
import { formatPrice } from "@/lib/seats";
import { PageHeader } from "@/components/home/PageHeader";
import { TicketActions } from "@/components/ticket/TicketActions";
import { StaffCheckIn } from "@/components/ticket/StaffCheckIn";

type TicketPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ staff?: string }>;
};

export default async function TicketPage({ params, searchParams }: TicketPageProps) {
  const { id } = await params;
  const { staff } = await searchParams;
  const isStaff = staff === "1";

  const ticket = await readTicket(id);
  if (!ticket) notFound();

  const checkIn = isStaff ? await readCheckIn(id) : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const qr = isStaff ? null : await QRCode.toDataURL(`${siteUrl}/ticket/${id}`, { margin: 1, width: 320 });

  const dateLabel = new Date(`${ticket.show.date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <PageHeader />

      <main className="mx-auto flex w-full max-w-sm flex-col gap-4 px-4 py-8">
        <h1 className="text-lg font-semibold">{isStaff ? "Ticket check-in" : "Booking confirmed"}</h1>

        <div id="ticket-card" className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white text-[#0A0A0A]">
          <div className="flex items-center justify-between bg-[#171717] px-4 py-2.5 text-white">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Clapperboard className="size-4" />
              Box Office
            </span>
            <span className="text-xs tracking-wide">ADMIT {ticket.seats.length}</span>
          </div>

          <div className="flex items-center gap-4 p-4">
            {ticket.poster && (
              <Image src={`https://image.tmdb.org/t/p/w185${ticket.poster}`} alt={ticket.show.movie} width={86} height={129} className="h-32 w-21.5 shrink-0 rounded-md object-cover" />
            )}
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold leading-tight">{ticket.show.movie}</h2>
              <p className="text-sm text-[#737373]">{dateLabel}</p>
            </div>
          </div>

          <div className="flex gap-8 border-t border-[#E5E5E5] px-4 py-3">
            <div>
              <p className="text-xs text-[#737373]">Showtime</p>
              <p className="text-lg font-semibold">{ticket.show.time}</p>
            </div>
            <div>
              <p className="text-xs text-[#737373]">Hall</p>
              <p className="text-lg font-semibold">{ticket.show.hall.replace(/^hall\s*/i, "")}</p>
            </div>
            <div>
              <p className="text-xs text-[#737373]">Seats</p>
              <div className="mt-0.5 flex flex-wrap gap-1">
                {ticket.seats.map((seat) => (
                  <span key={seat} className="rounded border border-[#D4D4D4] bg-[#FAFAFA] px-1.5 text-xs">
                    {seat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-0.5 bg-[#FAFAFA] px-4 py-3">
            <p className="text-xs text-[#737373]">Ticket holder</p>
            <p className="font-semibold">{ticket.customer.fullName}</p>
            <p className="text-xs tracking-widest text-[#A3A3A3]">•••• ••••</p>
            <p className="mt-1 text-sm font-semibold">Total&nbsp;&nbsp;{formatPrice(ticket.total)}</p>
            <p className="text-xs tracking-wide text-[#737373]">{id.slice(0, 8).toUpperCase()}</p>
          </div>

          {qr && (
            <div className="flex flex-col items-center gap-2 p-4">
              <img src={qr} alt="Ticket QR code" width={160} height={160} />
              <p className="text-xs font-semibold">Scan at the entrance</p>
            </div>
          )}
        </div>

        {isStaff ? (
          <StaffCheckIn id={id} checkedInAt={checkIn?.checkedInAt ?? null} />
        ) : (
          <>
            <div>
              <p className="text-sm font-semibold">Save your ticket before you leave.</p>
              <p className="text-sm text-[#737373]">Download it or take a screenshot with the QR code visible.</p>
            </div>
            <TicketActions id={id} />
          </>
        )}
      </main>
    </>
  );
}
