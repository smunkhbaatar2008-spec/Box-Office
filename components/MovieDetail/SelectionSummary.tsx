import { ArrowRight, Armchair, LucideArrowDown } from "lucide-react";
import { formatPrice } from "@/hooks/useSeatSelection";
import { Button } from "../ui/button";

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
        <Armchair className="size-4 text-[#FB2C36]" />
        Your selection
      </div>

      <p className="mt-6 text-[#737373] dark:text-[#A1A1A1]">
        {dateLabel} · {time ?? "Choose a showtime"} · {hall}
      </p>

      {seats.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {seats.map((id) => (
            <li key={id} className="rounded-xl border border-[#82181A] bg-white px-4 py-2 text-sm text-[#0A0A0A] dark:bg-transparent dark:text-[#FAFAFA]">
              {id} · {formatPrice(seatPrice(id))}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-[#737373] dark:text-[#A1A1A1]">Your perfect seats are waiting.</p>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E5] pt-6 dark:border-[#333333]">
        <span className="text-[#737373] dark:text-[#A1A1A1]">
          {seats.length} {seats.length === 1 ? "seat" : "seats"}
        </span>
        <span className="text-3xl font-bold">{formatPrice(total)}</span>
      </div>

      <Button type="button" size="lg" disabled={seats.length === 0} onClick={onContinue} className="mt-6 w-full bg-[#171717] text-white hover:bg-[#262626] dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white cursor-pointer">
        Continue <ArrowRight className="size-4" />
      </Button>
      <p className="mt-4 text-center text-sm text-[#737373] dark:text-[#A1A1A1]">Seats are reserved when you confirm your booking.</p>
    </div>
  );
};
