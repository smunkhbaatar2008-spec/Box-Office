"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ScanLine } from "lucide-react";
import type { Html5Qrcode } from "html5-qrcode";

const TICKET_ID = /\/ticket\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

export const QrScanner = () => {
  const router = useRouter();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState("");

  const stop = async () => {
    const scanner = scannerRef.current;
    scannerRef.current = null;
    if (scanner?.isScanning) await scanner.stop().catch(() => {});
    setActive(false);
  };

  const start = async () => {
    setError("");
    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      setActive(true);

      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 220 },
        async (text) => {
          const match = TICKET_ID.exec(text);
          if (!match) {
            setError("This is not a Box Office ticket.");
            return;
          }
          await stop();
          router.push(`/ticket/${match[1]}?staff=1`);
        },
        () => {},
      );
    } catch {
      setActive(false);
      setError("Could not open the camera. Allow camera access and use HTTPS or localhost.");
    }
  };

  useEffect(() => () => void stop(), []);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4 dark:border-[#333333] dark:bg-[#171717]">
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-black">
        <div id="qr-reader" className="size-full [&_video]:size-full [&_video]:object-cover" />
        {!active && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#A1A1A1]">
            <ScanLine className="size-10" />
            <p className="text-xs">Position the ticket QR inside the frame</p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={active ? stop : start}
        className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm font-semibold text-white hover:bg-[#262626] dark:bg-[#E5E5E5] dark:text-[#0A0A0A] dark:hover:bg-white"
      >
        <Camera className="size-4" />
        {active ? "Stop camera" : "Enable camera"}
      </button>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      <p className="text-xs text-[#737373] dark:text-[#A1A1A1]">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</p>
    </div>
  );
};
