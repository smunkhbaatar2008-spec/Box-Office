import { KeyboardEvent, useMemo, useState } from "react";
import { MAX_SEATS, compareSeats, getHall, getRows, priceForSeat, seatId } from "@/lib/seats";

export {
  STANDARD_PRICE,
  VIP_PRICE,
  MAX_SEATS,
  seatId,
  formatPrice,
  getHall,
  getRows,
  type HallConfig,
} from "@/lib/seats";

const NO_SEATS: string[] = [];

export const useSeatSelection = (hall: string, takenSeats: string[] = NO_SEATS) => {
  const config = getHall(hall);
  const rows = getRows(hall);

  const taken = useMemo(() => new Set(takenSeats), [takenSeats]);
  const removed = useMemo(() => new Set(config.removed), [config]);
  const [selected, setSelected] = useState<string[]>([]);

  const totalSeats = rows.length * config.columns - removed.size;

  const isVip = (row: string) => config.vipRows.includes(row);
  const isRemoved = (id: string) => removed.has(id);
  const seatPrice = (id: string) => priceForSeat(hall, id);

  const toggleSeat = (id: string) => {
    if (taken.has(id) || removed.has(id)) return;
    setSelected((prev) => {
      const current = prev.filter((s) => !taken.has(s));
      if (current.includes(id)) return current.filter((s) => s !== id);
      if (current.length >= MAX_SEATS) return current;
      return [...current, id];
    });
  };

  const available = selected.filter((id) => !taken.has(id));
  const total = available.reduce((sum, id) => sum + seatPrice(id), 0);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const id = (e.target as HTMLElement).dataset.seat;
    if (!id) return;

    const row = rows.indexOf(id[0]);
    const col = Number(id.slice(1));

    let dRow = 0;
    let dCol = 0;
    if (e.key === "ArrowUp") dRow = -1;
    else if (e.key === "ArrowDown") dRow = 1;
    else if (e.key === "ArrowLeft") dCol = -1;
    else if (e.key === "ArrowRight") dCol = 1;
    else return;

    e.preventDefault();

    let r = row + dRow;
    let c = col + dCol;
    while (r >= 0 && r < rows.length && c >= 1 && c <= config.columns) {
      const targetId = seatId(rows[r], c);
      if (!removed.has(targetId)) {
        e.currentTarget.querySelector<HTMLElement>(`[data-seat="${targetId}"]`)?.focus();
        return;
      }
      r += dRow;
      c += dCol;
    }
  };

  return {
    config,
    rows,
    taken,
    selected: [...available].sort(compareSeats),
    toggleSeat,
    total,
    totalSeats,
    handleKeyDown,
    isVip,
    isRemoved,
    seatPrice,
  };
};