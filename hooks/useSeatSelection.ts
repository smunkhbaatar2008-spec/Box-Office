import { KeyboardEvent, useMemo, useState } from "react";
import { HALLS } from "@/constants/halls";

export const STANDARD_PRICE = 20000;
export const VIP_PRICE = 40000;
export const MAX_SEATS = 8;

type HallConfig = {
  rows: number;
  columns: number;
  aislesAfter: number[];
  removed: string[];
  vipRows: string[];
};

export const seatId = (row: string, num: number) => `${row}${num}`;
export const formatPrice = (n: number) => `₮ ${n.toLocaleString("en-US")}`;

const NO_SEATS: string[] = [];

const compareSeats = (a: string, b: string) =>
  a[0] === b[0] ? Number(a.slice(1)) - Number(b.slice(1)) : a.localeCompare(b);

export const getHall = (hall: string): HallConfig => {
  const halls = HALLS as unknown as Record<string, HallConfig>;
  const key = String(hall).replace(/^hall\s*/i, "").trim().toUpperCase();
  return halls[key] ?? halls.A;
};

export const getRows = (hall: string) =>
  Array.from({ length: getHall(hall).rows }, (_, i) => String.fromCharCode(65 + i));

export const useSeatSelection = (hall: string, takenSeats: string[] = NO_SEATS) => {
  const config = getHall(hall);
  const rows = getRows(hall);

  const taken = useMemo(() => new Set(takenSeats), [takenSeats]);
  const [selected, setSelected] = useState<string[]>([]);

  const isVip = (row: string) => config.vipRows.includes(row);
  const seatPrice = (id: string) => (isVip(id[0]) ? VIP_PRICE : STANDARD_PRICE);

  const toggleSeat = (id: string) => {
    if (taken.has(id)) return;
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

    let row = rows.indexOf(id[0]);
    let col = Number(id.slice(1));

    if (e.key === "ArrowUp") row--;
    else if (e.key === "ArrowDown") row++;
    else if (e.key === "ArrowLeft") col--;
    else if (e.key === "ArrowRight") col++;
    else return;

    if (row < 0 || row >= rows.length || col < 1 || col > config.columns) return;

    e.preventDefault();
    e.currentTarget
      .querySelector<HTMLElement>(`[data-seat="${seatId(rows[row], col)}"]`)
      ?.focus();
  };

  return {
    config,
    rows,
    taken,
    selected: [...selected].sort(compareSeats),
    toggleSeat,
    total,
    handleKeyDown,
    isVip,
    seatPrice,
  };
};