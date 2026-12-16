"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Input } from "../ui/input";

type MovieSearchProps = {
  count: number;
};

export const MovieSearch = ({ count }: MovieSearchProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");
  const [isPending, startTransition] = useTransition();

  const handleChange = (text: string) => {
    setValue(text);
    const params = new URLSearchParams(searchParams.toString());
    if (text) params.set("q", text);
    else params.delete("q");
    startTransition(() => {
      router.replace(`?${params.toString()}`);
    });
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
      <span className="flex items-baseline gap-3 text-2xl sm:text-3xl font-bold">
        Now showing
        <p className="text-sm text-[#737373] font-normal whitespace-nowrap">{isPending ? "Searching..." : `${count} movies`}</p>
      </span>
      <Input value={value} onChange={(event) => handleChange(event.target.value)} className="w-full sm:max-w-72 h-11 border-[#E5E5E5] bg-white placeholder:text-[#737373] dark:border-[#333333] dark:bg-white/5 dark:placeholder:text-[#A1A1A1]" placeholder="Find your next movie…" />
    </div>
  );
};
