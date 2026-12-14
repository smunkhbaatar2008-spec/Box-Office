import { KeyboardEvent, useMemo, useState } from "react";
import { HALLS } from "@/constants/halls";

export const STANDARD_PRICE = 20000;
export const VIP_PRICE = 40000;
export const MAX_SEATS = 8;

export type HallConfig = {
  rows: number;
  columns: number;
  aislesAfter: number[];
  removed: string[];
  vipRows: string[];
};

export const seatId = (row: string, num: number) => `${row}${num}`;
export const formatPrice = (n: number) => `₮ ${n.toLocaleString("en-US")}`;

const NO_SEATS: string[] = [];

const compareSeats = (a: string, b: string) => (a[0] === b[0] ? Number(a.slice(1)) - Number(b.slice(1)) : a.localeCompare(b));

export const getHall = (hall: string): HallConfig => {
  const halls = HALLS as unknown as Record<string, HallConfig>;
  const key = String(hall)
    .replace(/^hall\s*/i, "")
    .trim()
    .toUpperCase();
  return halls[key] ?? halls.A;
};

export const getRows = (hall: string) => Array.from({ length: getHall(hall).rows }, (_, i) => String.fromCharCode(65 + i));

export const useSeatSelection = (hall: string, takenSeats: string[] = NO_SEATS) => {
  const config = getHall(hall);
  const rows = getRows(hall);

  const taken = useMemo(() => new Set(takenSeats), [takenSeats]);
  const removed = useMemo(() => new Set(config.removed), [config]);
  const [selected, setSelected] = useState<string[]>([]);

  const totalSeats = rows.length * config.columns - removed.size;

  const isVip = (row: string) => config.vipRows.includes(row);
  const isRemoved = (id: string) => removed.has(id);
  const seatPrice = (id: string) => (isVip(id[0]) ? VIP_PRICE : STANDARD_PRICE);

  const toggleSeat = (id: string) => {
    if (taken.has(id) || removed.has(id)) return;
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MAX_SEATS) return prev;
      return [...prev, id];
    });
  };

  const total = selected.reduce((sum, id) => sum + seatPrice(id), 0);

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

    // Байхгүй (removed) суудлыг алгасаад дараагийн суудал руу шилжинэ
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
    selected: [...selected].sort(compareSeats),
    toggleSeat,
    total,
    totalSeats,
    handleKeyDown,
    isVip,
    isRemoved,
    seatPrice,
  };
};
