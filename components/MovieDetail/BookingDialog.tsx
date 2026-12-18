"use client";

import { useState, type FormEvent } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/hooks/useSeatSelection";

type BookingDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movieTitle: string;
  dateLabel: string;
  time: string | null;
  seats: string[];
  total: number;
  onConfirm: (values: { fullName: string; phone: string }) => Promise<string | null>;
};

const inputClass =
  "h-12 rounded-xl border-[#E5E5E5] bg-white px-4 text-[#0A0A0A] placeholder:text-[#A3A3A3] focus-visible:ring-[#A3A3A3] dark:border-[#333333] dark:bg-white/5 dark:text-[#FAFAFA] dark:placeholder:text-[#737373]";

export const BookingDialog = ({ open, onOpenChange, movieTitle, dateLabel, time, seats, total, onConfirm }: BookingDialogProps) => {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [submitError, setSubmitError] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (pending) return;

    const next: { fullName?: string; phone?: string } = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^\d{8}$/.test(phone)) next.phone = "Enter an 8-digit phone number.";

    setErrors(next);
    setSubmitError("");
    if (Object.keys(next).length > 0) return;

    setPending(true);
    try {
      const error = await onConfirm({ fullName: fullName.trim(), phone });
      if (error) {
        setSubmitError(error);
        return;
      }
      setFullName("");
      setPhone("");
      onOpenChange(false);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <Dialog open={open && seats.length > 0} onOpenChange={(value) => !pending && onOpenChange(value)}>
      <DialogContent
        className="
      max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto
    rounded-3xl border border-[#E5E5E5] bg-white
    p-5 text-black ring-0 shadow-2xl
    dark:border-[#333333] dark:bg-[#171717] dark:text-white
    sm:max-w-lg sm:p-7
  "
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tight text-black sm:text-3xl dark:text-white">You’re almost there.</DialogTitle>
          <DialogDescription className="text-sm text-[#737373] dark:text-[#A1A1A1] sm:text-base">
            Add your details to reserve these seats. No payment is collected in this learning app.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 sm:p-5 dark:border-[#333333] dark:bg-[#0A0A0A]">
          <p className="font-semibold text-black dark:text-white">{movieTitle}</p>
          <p className="mt-1 text-sm wrap-break-word text-[#737373] dark:text-[#A1A1A1]">
            {dateLabel} · {time} · Seats {seats.join(", ")}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E5] pt-4 dark:border-[#333333]">
            <span className="text-black dark:text-white">
              {seats.length} {seats.length === 1 ? "ticket" : "tickets"}
            </span>
            <span className="font-bold text-black dark:text-white">{formatPrice(total)}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="fullName" className="font-semibold text-black dark:text-white">
              Full name *
            </Label>
            <Input id="fullName" className={inputClass} placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={pending} />
            {errors.fullName && <p className="text-sm text-red-500 dark:text-red-400">{errors.fullName}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="phone" className="font-semibold text-black dark:text-white">
              Phone number *
            </Label>
            <Input
              id="phone"
              className={inputClass}
              inputMode="numeric"
              maxLength={8}
              placeholder="99112233"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              disabled={pending}
            />
            {errors.phone ? <p className="text-sm text-red-500 dark:text-red-400">{errors.phone}</p> : <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">Enter your 8-digit phone number.</p>}
          </div>

          {submitError && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className=" flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 bg-[#171717] text-center text-sm text-white sm:text-base font-semibold transition-colors hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white"
          >
            {pending ? <Loader2 className="size-4 shrink-0 animate-spin" /> : <ShieldCheck className="size-4 shrink-0" />}
            {pending ? "Reserving..." : <>Confirm booking · {formatPrice(total)}</>}
          </button>
        </form>

        <p className="text-center text-sm text-[#737373] dark:text-[#A1A1A1]">Keep your ticket link private. Your QR code is your entry pass.</p>
      </DialogContent>
    </Dialog>
  );
};
