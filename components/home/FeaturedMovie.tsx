import Image from "next/image";
import { ArrowRight, CalendarDays, Star, TicketSlash } from "lucide-react";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { GENRES } from "../Movie/MovieGenre";
import Link from "next/link";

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
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/movie/${featured.id}#booking`}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-900 px-7 text-sm font-medium text-white transition hover:bg-red-800 sm:w-auto"
          >
            <TicketSlash className="size-4" />
            Get tickets
            <ArrowRight className="size-4" />
          </Link>

          <a
            href="#now-showing"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto"
          >
            <CalendarDays className="size-4" />
            Browse lineup
          </a>
        </div>
      </div>
    </div>
  );
};
