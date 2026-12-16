"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ScanLine } from "lucide-react";
import { checkInTicket } from "@/app/actions/booking";

type StaffCheckInProps = {
  id: string;
  checkedInAt: string | null;
};

const REDIRECT_DELAY = 1500;

export const StaffCheckIn = ({ id, checkedInAt }: StaffCheckInProps) => {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [justCheckedIn, setJustCheckedIn] = useState(false);

  useEffect(() => {
    if (!justCheckedIn) return;
    const timer = setTimeout(() => router.push("/scan"), REDIRECT_DELAY);
    return () => clearTimeout(timer);
  }, [justCheckedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin || pending) return;

    setPending(true);
    setError("");
    const result = await checkInTicket(id, pin);
    setPending(false);

    if (!result.ok) {
      setError(result.error);
      if (result.error.includes("already")) router.refresh();
      return;
    }

    setPin("");
    setJustCheckedIn(true);
  };

  const done = justCheckedIn || Boolean(checkedInAt);
  const time = new Date(checkedInAt ?? Date.now()).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-5 dark:border-[#333333] dark:bg-[#171717]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">Staff admission</h2>
        <span className={done ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium whitespace-nowrap text-green-700 dark:bg-green-500/15 dark:text-green-400" : "text-sm whitespace-nowrap"}>
          {done ? `Checked in · ${time}` : "Awaiting check-in"}
        </span>
      </div>

      {justCheckedIn ? (
        <div role="status" className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
          <CheckCircle2 className="size-4 shrink-0" />
          Admitted. Returning to the scanner…
        </div>
      ) : checkedInAt ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">This ticket has been used. Do not admit again.</p>
          <button
            type="button"
            onClick={() => router.push("/scan")}
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm font-semibold text-white hover:bg-[#262626] dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white"
          >
            <ScanLine className="size-4" />
            Scan next ticket
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <label htmlFor="staff-pin" className="text-sm">
            Staff PIN
          </label>
          <div className="flex gap-2">
            <input
              id="staff-pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={10}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              disabled={pending}
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#E5E5E5] bg-white px-3 placeholder:text-[#A3A3A3] dark:border-[#333333] dark:bg-white/5 dark:placeholder:text-[#737373]"
            />
            <button
              type="submit"
              disabled={!pin || pending}
              className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#171717] px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-[#A3A3A3] dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white dark:disabled:bg-[#525252]"
            >
              {pending ? "Checking..." : "Check in ticket"}
            </button>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}
          <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">Checking in admits everyone on this ticket.</p>
        </form>
      )}
    </div>
  );
};
