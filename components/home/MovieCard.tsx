import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Clock, Star } from "lucide-react";
import { GENRES } from "@/components/Movie/MovieGenre";
import type { Movie } from "@/lib/tmdb";

type MovieCardProps = {
  movie: Movie & { hall: string; time: string };
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex w-full flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white transition-colors hover:border-[#A3A3A3] dark:border-[#333333] dark:bg-[#171717] dark:hover:border-[#525252] cursor-pointer"
    >
      <div className="relative aspect-2/3 w-full overflow-hidden text-white p-3 flex flex-col justify-between">
        {movie.poster_path && (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        )}

        <Badge className="relative z-10 w-fit border border-[#FFFFFF33] bg-[#00000099] uppercase tracking-wider">
          Hall {movie.hall}
        </Badge>

        <span className="relative z-10 flex items-center gap-1">
          <Star className="size-3 fill-current" />
          <p className="text-sm">{movie.vote_average.toFixed(1)}</p>
        </span>
      </div>

      <div className="flex flex-col gap-1 px-4 py-3">
        <span className="font-semibold truncate">{movie.title}</span>
        <span className="text-[#737373] dark:text-[#A1A1A1] text-xs truncate">
          {movie.genre_ids
            .slice(0, 3)
            .map((id) => GENRES[id])
            .filter(Boolean)
            .join(" · ")}
        </span>
        <span className="mt-2 border-t border-dashed border-[#E5E5E5] dark:border-[#333333] pt-3 text-[11px] text-[#737373] dark:text-[#A1A1A1] flex items-center gap-1.5">
          <Clock className="size-3" />
          Daily · {movie.time}
        </span>
      </div>
    </Link>
  );
};