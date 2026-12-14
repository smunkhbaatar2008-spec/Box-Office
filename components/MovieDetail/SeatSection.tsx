"use client";

import { useState } from "react";
import { ArrowRight, Armchair, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MAX_SEATS, STANDARD_PRICE, VIP_PRICE, formatPrice, seatId, useSeatSelection } from "@/hooks/useSeatSelection";
import { useBottomSheet } from "@/hooks/useBottomSheet";
import { useTakenSeats } from "@/hooks/useTakenSeats";
import { BookingDialog } from "./BookingDialog";
import { SelectionSummary } from "./SelectionSummary";

type SeatSectionProps = {
  movieTitle: string;
  hall: string;
  dateLabel: string;
  time: string | null;
  takenSeats?: string[];
};

export const SeatSection = ({ movieTitle, hall, dateLabel, time }: SeatSectionProps) => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookedSeats = useTakenSeats(movieTitle, dateLabel, time, hall, bookingOpen);
  const { config, rows, taken, selected, toggleSeat, total, handleKeyDown, isVip, seatPrice } = useSeatSelection(hall, bookedSeats);
  const { isOpen, open, close } = useBottomSheet();

  const removed = config.removed as string[];
  const aisles = config.aislesAfter as number[];
  const seatCount = rows.length * config.columns - removed.length;

  const handleContinue = () => {
    close();
    setBookingOpen(true);
  };

  const summary = <SelectionSummary dateLabel={dateLabel} time={time} hall={hall} seats={selected} total={total} seatPrice={seatPrice} onContinue={handleContinue} />;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-600">02</span>
            <h2 className="text-xl font-semibold">Find your favorite seat</h2>
          </div>
          <span className="text-sm text-zinc-500">{hall}</span>
        </div>

        {!time ? (
          <div className="flex min-h-80 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#474747] text-center">
            <Armchair className="size-8 text-zinc-500" />
            <p className="mt-2 font-semibold">First, choose your showtime.</p>
            <p className="text-sm text-zinc-500">Then make yourself comfortable.</p>
          </div>
        ) : (
          <>
            <div className="rounded-3xl border border-zinc-200 p-6 sm:p-10">
              <div className="mx-auto mb-10 flex w-2/3 max-w-md flex-col items-center gap-2">
                <div className="h-10 w-full rounded-t-[50%] border-t-4 border-zinc-300 bg-linear-to-b from-zinc-100 to-transparent" />
                <span className="text-xs tracking-[0.25em] text-zinc-500">SCREEN THIS WAY</span>
              </div>

              <div className="flex flex-col items-center gap-3 overflow-x-auto" onKeyDown={handleKeyDown}>
                {rows.map((row) => {
                  const vip = isVip(row);
                  return (
                    <div key={row} className={cn("flex items-center gap-2 rounded-xl px-2 py-1", vip && "bg-[#fdf3e3] dark:bg-[#2a2012]")}>
                      <div className="flex w-8 flex-col items-center text-xs text-zinc-500">
                        {row}
                        {vip && <b className="text-[#8a4a0b] dark:text-yellow-400">VIP</b>}
                      </div>

                      {Array.from({ length: config.columns }, (_, i) => {
                        const n = i + 1;
                        const id = seatId(row, n);
                        const gap = n > 1 && aisles.includes(n - 1);

                        if (removed.includes(id)) {
                          return <div key={id} className={cn("size-9 shrink-0", gap && "ml-6")} />;
                        }

                        const isTaken = taken.has(id);
                        const isSelected = selected.includes(id);

                        return (
                          <button
                            key={id}
                            type="button"
                            data-seat={id}
                            aria-label={`Seat ${id}`}
                            aria-pressed={isSelected}
                            aria-disabled={isTaken}
                            onClick={() => toggleSeat(id)}
                            className={cn(
                              "size-9 shrink-0 rounded-md border-b-4 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white",
                              gap && "ml-6",
                              isTaken
                                ? "cursor-not-allowed border-zinc-300 bg-zinc-300 text-zinc-500 dark:border-zinc-900 dark:bg-zinc-900 dark:text-zinc-600"
                                : isSelected
                                  ? "cursor-pointer border-zinc-900 bg-zinc-900 text-white dark:border-[#E5E5E5] dark:bg-[#E5E5E5] dark:text-zinc-900"
                                  : vip
                                    ? "cursor-pointer border-[#e8a04a] bg-[#fbe3b9] text-[#8a4a0b] hover:bg-[#f8d9a2] dark:border-[#b9720f] dark:bg-[#5a3a10] dark:text-[#fcd34d] dark:hover:bg-[#6b4513]"
                                    : "cursor-pointer border-zinc-300 bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700",
                            )}
                          >
                            {isTaken ? "×" : n}
                          </button>
                        );
                      })}

                      <div className="w-8 text-center text-xs text-zinc-500">{row}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 text-center text-sm text-zinc-500">
              <div className="flex flex-wrap justify-center gap-5">
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded bg-zinc-200 dark:bg-zinc-800" /> Available
                </span>
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded bg-zinc-900 dark:bg-[#E5E5E5]" /> Selected
                </span>
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded bg-zinc-300 dark:bg-zinc-900" /> Taken
                </span>
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded border border-[#e8a04a] bg-[#fbe3b9] dark:border-[#b9720f] dark:bg-[#5a3a10]" />
                  VIP · {formatPrice(VIP_PRICE)}
                </span>
              </div>
              <p>
                {seatCount} seats · Standard {formatPrice(STANDARD_PRICE)} · Select up to {MAX_SEATS} · Use arrow keys to move between seats
              </p>
            </div>
          </>
        )}
      </section>

      <aside className="hidden h-fit rounded-3xl border border-zinc-200 p-6 lg:sticky lg:top-6 lg:block">{summary}</aside>

      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-zinc-200 bg-white px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden dark:bg-zinc-950">
          <div>
            <p className="text-2xl font-bold">{formatPrice(total)}</p>
            <p className="text-sm text-zinc-500">
              {selected.length} {selected.length === 1 ? "seat" : "seats"} selected
            </p>
          </div>
          <Button type="button" size="lg" onClick={open}>
            Review seats <ArrowRight className="size-4" />
          </Button>
        </div>
      )}

      <div className={cn("fixed inset-0 z-50 lg:hidden", !isOpen && "pointer-events-none")} aria-hidden={!isOpen}>
        <div onClick={close} className={cn("absolute inset-0 bg-black/40 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0")} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your selection"
          className={cn(
            "absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl transition-transform duration-300 dark:bg-zinc-950",
            isOpen ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-300" />
          <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-zinc-500 hover:bg-zinc-100">
            <X className="size-5" />
          </button>
          {summary}
        </div>
      </div>

      {time && <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} movieTitle={movieTitle} dateLabel={dateLabel} time={time} hall={hall} seats={selected} total={total} />}
    </div>
  );
};
