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

export const compareSeats = (a: string, b: string) =>
  a[0] === b[0] ? Number(a.slice(1)) - Number(b.slice(1)) : a.localeCompare(b);

export const getHall = (hall: string): HallConfig => {
  const halls = HALLS as unknown as Record<string, HallConfig>;
  const key = String(hall).replace(/^hall\s*/i, "").trim().toUpperCase();
  return halls[key] ?? halls.A;
};

export const getRows = (hall: string) =>
  Array.from({ length: getHall(hall).rows }, (_, i) => String.fromCharCode(65 + i));

export const priceForSeat = (hall: string, id: string) =>
  getHall(hall).vipRows.includes(id[0]) ? VIP_PRICE : STANDARD_PRICE;

export const isValidSeat = (hall: string, id: string) => {
  const match = /^([A-Z])(\d{1,2})$/.exec(id);
  if (!match) return false;
  const config = getHall(hall);
  const col = Number(match[2]);
  return getRows(hall).includes(match[1]) && col >= 1 && col <= config.columns && !config.removed.includes(id);
};