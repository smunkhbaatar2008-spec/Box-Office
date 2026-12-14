"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { createBooking } from "@/app/actions/booking";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBookingForm } from "@/hooks/useBookingForm";
import { formatPrice } from "@/hooks/useSeatSelection";

type BookingDetails = {
  movieTitle: string;
  dateLabel: string;
  time: string;
  hall: string;
  seats: string[];
  total: number;
};

type BookingDialogProps = BookingDetails & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const primaryButton = "w-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-[#E5E5E5] dark:text-black dark:hover:bg-white";

const inputClass =
  "h-12 rounded-xl border border-zinc-200 bg-transparent px-4 text-base shadow-none focus-visible:border-zinc-900 focus-visible:ring-1 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:focus-visible:border-zinc-300 dark:focus-visible:ring-zinc-300";

const BookingContent = ({ movieTitle, dateLabel, time, hall, seats, total, onClose }: BookingDetails & { onClose: () => void }) => {
  const [confirmed, setConfirmed] = useState(false);

  const form = useBookingForm(async (data) => {
    const result = await createBooking({
      show: { movie: movieTitle, date: dateLabel, time, hall },
      seats,
      customer: data,
      total,
    });
    if (!result.ok) throw new Error(`Seats already taken: ${result.taken.join(", ")}`);
    setConfirmed(true);
  });

  if (confirmed) {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <CheckCircle2 className="size-12 text-green-600" />
        <DialogTitle className="text-2xl">Booking confirmed</DialogTitle>
        <DialogDescription className="text-zinc-500">
          {form.fullName}, your seats {seats.join(", ")} are reserved for {movieTitle}.
        </DialogDescription>
        <Button size="lg" className={`mt-4 ${primaryButton}`} onClick={onClose}>
          Done
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-5">
      <DialogHeader>
        <DialogTitle className="text-3xl">You’re almost there.</DialogTitle>
        <DialogDescription className="text-zinc-500">Add your details to reserve these seats. No payment is collected in this learning app.</DialogDescription>
      </DialogHeader>

      <div className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
        <p className="font-semibold">{movieTitle}</p>
        <p className="mt-1 text-sm text-zinc-500">
          {dateLabel} · {time} · {hall}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {seats.map((id) => (
            <Badge key={id} variant="outline" className="border-zinc-300 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
              {id}
            </Badge>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <span>
            {seats.length} {seats.length === 1 ? "ticket" : "tickets"}
          </span>
          <span className="text-xl font-bold">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="booking-name">
          Full name <span className="text-red-600">*</span>
        </Label>
        <Input
          id="booking-name"
          className={inputClass}
          value={form.fullName}
          onChange={(e) => form.setFullName(e.target.value)}
          placeholder="Your full name"
          autoComplete="name"
          aria-invalid={form.showErrors && !!form.errors.fullName}
        />
        {form.showErrors && form.errors.fullName && <p className="text-sm text-red-600">{form.errors.fullName}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="booking-phone">
          Phone number <span className="text-red-600">*</span>
        </Label>
        <Input
          id="booking-phone"
          className={inputClass}
          value={form.phone}
          onChange={(e) => form.changePhone(e.target.value)}
          placeholder="99112233"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-invalid={form.showErrors && !!form.errors.phone}
        />
        <p className={form.showErrors && form.errors.phone ? "text-sm text-red-600" : "text-sm text-zinc-500"}>Enter your 8-digit phone number.</p>
      </div>

      {form.submitError && (
        <p role="alert" className="text-sm text-red-600">
          {form.submitError}
        </p>
      )}

      <Button type="submit" size="lg" className={primaryButton} disabled={form.isSubmitting}>
        <ShieldCheck className="size-4" />
        {form.isSubmitting ? "Booking..." : `Confirm booking · ${formatPrice(total)}`}
      </Button>

      <p className="text-center text-xs text-zinc-500">Keep your ticket link private. Your QR code is your entry pass.</p>
    </form>
  );
};

export const BookingDialog = ({ open, onOpenChange, ...details }: BookingDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-zinc-200 bg-white text-zinc-900 sm:max-w-xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
        <BookingContent {...details} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
};
