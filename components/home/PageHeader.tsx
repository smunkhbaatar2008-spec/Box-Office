import { Clapperboard, ScanSquare } from "lucide-react";
import { Button } from "../ui/button";
import { ThemeToggle } from "./ThemeToggle";

export const PageHeader = () => {
  return (
    <header className="w-full h-16.25 pb-px border-b flex items-center justify-between border-[#D6D3D1] px-4 dark:border-white/10 sm:px-8 lg:px-20">
      <span className="flex gap-1.5 items-center">
        <Clapperboard className="w-9.5 h-9.5 shrink-0 bg-[#9F0712] rounded-xl p-2 text-white" />
        <span className="font-black text-xl sm:text-2xl whitespace-nowrap">Box Office</span>
      </span>
      <div className="flex gap-2 sm:gap-4 items-center">
        <span className="hidden sm:inline text-sm whitespace-nowrap">Now showing</span>
        <Button className="size-icon cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-800">
          <ScanSquare />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
};
