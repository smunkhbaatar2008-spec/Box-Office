"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Armchair, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAX_SEATS, STANDARD_PRICE, VIP_PRICE, formatPrice, seatId, useSeatSelection } from "@/hooks/useSeatSelection";
import { useBottomSheet } from "@/hooks/useBottomSheet";
import { confirmBooking } from "@/app/actions/booking";
import { SelectionSummary } from "./SelectionSummary";
import { BookingDialog } from "./BookingDialog";

type SeatSectionProps = {
  movieTitle: string;
  movie: string;
  hall: string;
  date: string;
  dateLabel: string;
  time: string | null;
  takenSeats?: string[];
  onSeatsChanged?: () => void;
};

export const SeatSection = ({ movieTitle, movie, hall, date, dateLabel, time, takenSeats, onSeatsChanged }: SeatSectionProps) => {
  const router = useRouter();
  const { config, rows, taken, selected, toggleSeat, total, handleKeyDown, isVip, seatPrice } = useSeatSelection(hall, takenSeats);
  const { isOpen, open, close } = useBottomSheet();
  const [dialogOpen, setDialogOpen] = useState(false);

  const seatCount = rows.length * config.columns - (config.removed as string[]).length;

  const handleContinue = () => {
    close();
    setDialogOpen(true);
  };

  const handleConfirm = async ({ fullName, phone }: { fullName: string; phone: string }) => {
    if (!time) return "Please choose a showtime first.";

    const result = await confirmBooking({
      show: { movie, date, time, hall },
      seats: selected,
      fullName,
      phone,
    });

    if (!result.ok) {
      onSeatsChanged?.();
      return result.error;
    }

    router.push(`/ticket/${result.id}`);
    return null;
  };

  const summary = <SelectionSummary dateLabel={dateLabel} time={time} hall={hall} seats={selected} total={total} seatPrice={seatPrice} onContinue={handleContinue} />;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="flex min-w-0 flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#F5F5F5] text-xs font-semibold text-[#171717] dark:bg-[#262626] dark:text-[#D4D4D4]">02</span>
            <h2 className="text-xl font-semibold">Find your favorite seat</h2>
          </div>
          <span className="text-sm text-[#737373] dark:text-[#A1A1A1]">{hall}</span>
        </div>

        {!time ? (
          <div className="flex min-h-80 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#D4D4D4] bg-white text-center dark:bg-[#171717] dark:border-[#474747]">
            <Armchair className="size-8 text-[#737373] dark:text-[#A1A1A1]" />
            <p className="mt-2 font-semibold">First, choose your showtime.</p>
            <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">Then make yourself comfortable.</p>
          </div>
        ) : (
          <>
            <div className="min-w-0 rounded-3xl border border-[#E5E5E5] bg-white p-6 sm:p-10 dark:border-[#333333] dark:bg-[#171717]">
              <div className="mx-auto mb-10 flex w-2/3 max-w-md flex-col items-center gap-2">
                <div className="h-8 w-full rounded-t-[50%] border-t-4 border-orange-300 bg-linear-to-b from-[#F5F5F5] to-transparent dark:border-orange-600 dark:from-[#262626]/40" />
                <span className="text-xs tracking-[0.25em] text-[#737373] dark:text-[#A1A1A1]">SCREEN THIS WAY</span>
              </div>

              <div className="overflow-x-auto pb-2" onKeyDown={handleKeyDown}>
                <div className="mx-auto flex w-max flex-col gap-3">
                  {rows.map((row) => {
                    const vip = isVip(row);
                    return (
                      <div key={row} className={cn("flex items-center gap-2 rounded-xl px-2 py-1", vip && "bg-[#fdf3e3] dark:bg-[#2a2012]")}>
                        <div className="flex w-8 flex-col items-center text-xs text-[#737373] dark:text-[#A1A1A1]">
                          {row}
                          {vip && <b className="text-[#8a4a0b] dark:text-yellow-400">VIP</b>}
                        </div>

                        {Array.from({ length: config.columns }, (_, i) => {
                          const n = i + 1;
                          const id = seatId(row, n);
                          const gap = n > 1 && (config.aislesAfter as number[]).includes(n - 1);

                          if ((config.removed as string[]).includes(id)) {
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
                                  ? "cursor-not-allowed border-[#D4D4D4] bg-[#D4D4D4] text-[#A3A3A3] dark:border-[#262626] dark:bg-[#262626] dark:text-[#525252]"
                                  : isSelected
                                    ? "cursor-pointer border-[#171717] bg-[#171717] text-white dark:border-[#E5E5E5] dark:bg-[#E5E5E5] dark:text-[#171717]"
                                    : vip
                                      ? "cursor-pointer border-[#e8a04a] bg-[#fbe3b9] text-[#8a4a0b] hover:bg-[#f8d9a2] dark:border-[#b9720f] dark:bg-[#5a3a10] dark:text-[#fcd34d] dark:hover:bg-[#6b4513]"
                                      : "cursor-pointer border-[#D4D4D4] bg-[#F5F5F5] text-[#404040] hover:bg-[#E5E5E5] dark:border-[#525252] dark:bg-[#404040] dark:text-[#FAFAFA] dark:hover:bg-[#525252]",
                              )}
                            >
                              {isTaken ? "×" : n}
                            </button>
                          );
                        })}

                        <div className="w-8 text-center text-xs text-[#737373] dark:text-[#A1A1A1]">{row}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 text-center text-sm text-[#737373] dark:text-[#A1A1A1]">
              <div className="flex flex-wrap justify-center gap-5">
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded border border-[#D4D4D4] bg-[#F5F5F5] dark:border-[#525252] dark:bg-[#404040]" /> Available
                </span>
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded bg-[#171717] dark:bg-[#E5E5E5]" /> Selected
                </span>
                <span className="flex items-center gap-2">
                  <i className="size-3 rounded bg-[#D4D4D4] dark:bg-[#262626]" /> Taken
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

      <aside className="hidden h-fit rounded-3xl border border-[#E5E5E5] bg-white p-6 lg:sticky lg:top-6 lg:block dark:border-[#333333] dark:bg-[#171717]">{summary}</aside>

      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex w-full items-center justify-between gap-3 border-t border-[#E5E5E5] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-4 lg:hidden dark:border-[#333333] dark:bg-[#171717]">
          <div className="min-w-0">
            <p className="text-xl font-bold sm:text-2xl">{formatPrice(total)}</p>
            <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">
              {selected.length} {selected.length === 1 ? "seat" : "seats"} selected
            </p>
          </div>
          <button
            type="button"
            onClick={open}
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#171717] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#262626] sm:px-5 sm:text-base dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white"
          >
            Review seats <ArrowRight className="size-4" />
          </button>
        </div>
      )}

      <div className={cn("fixed inset-0 z-50 lg:hidden", !isOpen && "pointer-events-none")} aria-hidden={!isOpen}>
        <div onClick={close} className={cn("absolute inset-0 bg-black/40 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0")} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your selection"
          className={cn(
            "absolute inset-x-0 bottom-0 max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl transition-transform duration-300 sm:p-6 dark:bg-[#171717]",
            isOpen ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#D4D4D4] dark:bg-[#404040]" />
          <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 cursor-pointer rounded-full border border-black p-2 text-black hover:bg-black/5 dark:border-white/20 dark:text-[#FAFAFA] dark:hover:bg-white/10">
            <X className="size-5" />
          </button>
          {summary}
        </div>
      </div>

      <BookingDialog open={dialogOpen} onOpenChange={setDialogOpen} movieTitle={movieTitle} dateLabel={dateLabel} time={time} seats={selected} total={total} onConfirm={handleConfirm} />
    </div>
  );
};
