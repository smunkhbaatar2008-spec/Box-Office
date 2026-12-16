import { MovieCard } from "./MovieCard";
import type { getNowPlayingMovies } from "@/lib/tmdb";

type AllMoviesProps = {
  movies: Awaited<ReturnType<typeof getNowPlayingMovies>>;
};

export const AllMovies = ({ movies }: AllMoviesProps) => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {movies.length === 0 ? (
        <p className="col-span-full text-[#737373] dark:text-[#A1A1A1]">Nothing here yet.</p>
      ) : (
        movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
      )}
    </div>
  );
};