import { ArrowRight, Armchair } from "lucide-react";
import { formatPrice } from "@/hooks/useSeatSelection";

type SelectionSummaryProps = {
  dateLabel: string;
  time: string | null;
  hall: string;
  seats: string[];
  total: number;
  seatPrice: (id: string) => number;
  onContinue?: () => void;
};

export const SelectionSummary = ({ dateLabel, time, hall, seats, total, seatPrice, onContinue }: SelectionSummaryProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 font-semibold">
        <Armchair className="size-4" />
        Your selection
      </div>

      <p className="mt-6 text-zinc-500">
        {dateLabel} · {time ?? "Choose a showtime"} · {hall}
      </p>

      {seats.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {seats.map((id) => (
            <li key={id} className="rounded-xl border border-zinc-200 px-4 py-2 text-sm">
              {id} · {formatPrice(seatPrice(id))}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-zinc-500">Your perfect seats are waiting.</p>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-6">
        <span className="text-zinc-500">
          {seats.length} {seats.length === 1 ? "seat" : "seats"}
        </span>
        <span className="text-3xl font-bold">{formatPrice(total)}</span>
      </div>

      <button
        type="button"
        disabled={seats.length === 0}
        onClick={onContinue}
        className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 font-semibold text-white disabled:cursor-not-allowed  dark:bg-[#E5E5E5] dark:text-black"
      >
        Continue <ArrowRight className="size-4" />
      </button>

      <p className="mt-4 text-center text-sm text-zinc-500">Seats are reserved when you confirm your booking.</p>
    </div>
  );
};