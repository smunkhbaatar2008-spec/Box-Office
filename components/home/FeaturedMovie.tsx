import Image from "next/image";
import { ArrowRight, CalendarDays, Star, TicketSlash } from "lucide-react";
import { Button } from "../ui/button";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { GENRES } from "../Movie/MovieGenre";

export const FeaturedMovie = async () => {
  const movies = await getNowPlayingMovies();
  const featured = movies[0];

  if (!featured) return null;

  const genres = featured.genre_ids
    .map((id) => GENRES[id])
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");

  return (
    <div className="relative isolate overflow-hidden flex flex-col w-full min-h-96 lg:h-124 rounded-3xl bg-black text-white px-5 py-10 sm:px-10 lg:px-20 justify-center gap-4 sm:gap-7">
      {featured.backdrop_path && <Image src={`https://image.tmdb.org/t/p/w1280${featured.backdrop_path}`} alt={featured.title} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />}

      <span className="flex font-semibold text-sm">FEATURED SCREENING</span>
      <h1 className="font-black text-4xl sm:text-5xl lg:text-7xl wrap-break-word">{featured.title}</h1>

      <div className="flex gap-3 items-center">
        <Star className="w-3 h-3" />
        <span className="font-semibold text-sm">{featured.vote_average.toFixed(1)}</span>
        <span>|</span>
        <p className="text-[#D4D4D8]">{genres}</p>
      </div>

      <span className="text-sm text-[#D4D4D8] line-clamp-3 max-w-2xl">{featured.overview}</span>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="w-full sm:w-43.5 h-12 rounded-xl bg-[#82181A] cursor-pointer">
          <TicketSlash />
          Get tickets
          <ArrowRight />
        </Button>
        <Button className="w-full sm:w-34 h-12 rounded-xl border border-white dark:border-white/20">
          <CalendarDays />
          Browse lineup
        </Button>
      </div>
    </div>
  );
};
