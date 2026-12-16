import Link from "next/link";
import { Clapperboard, ScanSquare } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export const PageHeader = () => {
  return (
    <header className="w-full h-16.25 pb-px border-b flex items-center justify-between border-[#E5E5E5] px-4 dark:border-[#333333] sm:px-8 lg:px-20">
      <Link
        href="/"
        aria-label="Box Office home"
        className="flex gap-1.5 items-center rounded-xl transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
      >
        <Clapperboard className="w-9.5 h-9.5 shrink-0 bg-[#9F0712] rounded-xl p-2 text-white" />
        <span className="font-black text-xl sm:text-2xl whitespace-nowrap">Box Office</span>
      </Link>
      <div className="flex gap-2 sm:gap-4 items-center">
        <span className="hidden sm:inline text-sm whitespace-nowrap text-[#737373] dark:text-[#E5E5E5]">Now showing</span>
        <Link
          href="/scan"
          aria-label="Scan a ticket"
          className="flex size-9 items-center justify-center rounded-lg border border-black text-black hover:bg-black/5 dark:border-transparent dark:text-[#FAFAFA] dark:hover:bg-white/10">
          <ScanSquare className="size-4" />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
};
