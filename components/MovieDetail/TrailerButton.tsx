"use client";

import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const TrailerButton = ({ videoKey, title }: { videoKey: string; title: string }) => (
  <Dialog>
    <DialogTrigger className="flex w-fit cursor-pointer items-center gap-3 rounded-2xl border border-white/40 px-8 py-4 text-white hover:bg-white/10">
      <Play className="size-5" /> Watch trailer
    </DialogTrigger>
    <DialogContent className="gap-4 rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 sm:max-w-4xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
      <DialogTitle className="pr-10 text-base font-semibold">{title} · Official trailer</DialogTitle>
      <iframe
        className="aspect-video w-full rounded-xl"
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
        title={`${title} trailer`}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </DialogContent>
  </Dialog>
);
