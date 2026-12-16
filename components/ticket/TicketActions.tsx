"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { toPng } from "html-to-image";

export const TicketActions = ({ id }: { id: string }) => {
  const [status, setStatus] = useState("");

  const handleDownload = async () => {
    const node = document.getElementById("ticket-card");
    if (!node) return;
    try {
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: "#ffffff" });
      const link = document.createElement("a");
      link.download = `box-office-ticket-${id.slice(0, 8)}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setStatus("Download failed. Please take a screenshot instead.");
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "My Box Office ticket", url });
      } else {
        await navigator.clipboard.writeText(url);
        setStatus("Ticket link copied.");
      }
    } catch {}
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleDownload}
          className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm font-semibold text-white hover:bg-[#262626] dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white"
        >
          <ArrowDown className="size-4" /> Download ticket
        </button>
        <button type="button" onClick={handleShare} className="h-11 cursor-pointer rounded-xl border border-[#E5E5E5] px-6 text-sm font-semibold hover:bg-black/5 dark:border-[#333333] dark:hover:bg-white/10">
          Share
        </button>
      </div>
      {status && <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">{status}</p>}
    </div>
  );
};
