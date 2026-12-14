import { Button } from "@base-ui/react";
import Image from "next/image";
import { ArrowLeft, Clock, Play } from "lucide-react";
import { MovieDetail } from "@/lib/tmdb";

type HeroSectionProps = {
  movie: MovieDetail;
};

export const HeroSection = ({ movie }: HeroSectionProps) => {
  const stars = movie.credits?.cast.slice(0, 5).map((c) => c.name) ?? [];

  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      {movie.backdrop_path && <Image src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`} alt={movie.title} fill priority className="object-cover opacity-40" />}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-8 py-10">
        <Button className="flex w-fit cursor-pointer items-center gap-2 text-sm text-[#9F9FA9] hover:text-white">
          <ArrowLeft className="size-4" />
          Back to movies
        </Button>

        <div className="flex flex-col gap-8 md:flex-row md:items-end">
          {movie.poster_path && <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} width={176} height={264} className="shrink-0 rounded-2xl" />}

          <div className="flex max-w-3xl flex-col gap-4">
            {movie.hall && <span className="w-fit rounded-full border border-white/20 px-3 py-1 text-sm font-semibold uppercase tracking-widest">HALL {movie.hall}</span>}

            <h1 className="text-4xl font-black leading-tight md:text-6xl">{movie.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#D4D4D8]">
              <span className="text-white">★ {movie.vote_average.toFixed(1)}</span>
              {movie.runtime ? (
                <span className="flex items-center gap-1">
                  <Clock className="size-4" />
                  {movie.runtime} min
                </span>
              ) : null}
              <span>{movie.genres?.map((g) => g.name).join(" · ")}</span>
            </div>

            <p className="text-base leading-7 text-[#D4D4D8]">{movie.overview}</p>

            {stars.length > 0 && (
              <p className="text-sm text-[#9F9FA9]">
                <span className="font-semibold text-[#E4E4E7]">Starring</span> {stars.join(" · ")}
              </p>
            )}

            <Button className="flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-white/20 px-4 py-2 hover:bg-white/30">
              <Play className="size-4" />
              <span className="text-sm">Watch trailer</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
