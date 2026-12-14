import { FeaturedMovie } from "./FeaturedMovie";
import { MovieSearch } from "./MovieSearch";
import { HallsCategory } from "./HallsCategory";
import { AllMovies } from "./AllMovies";
import { getNowPlayingMovies } from "@/lib/tmdb";

type PageMainProps = {
  q?: string;
  hall?: string;
};

export const PageMain = async ({ q, hall }: PageMainProps) => {
  const movies = await getNowPlayingMovies();

  const filteredMovies = movies.filter((movie) => {
    const matchesQuery = q
      ? movie.title.toLowerCase().includes(q.toLowerCase())
      : true;
    const matchesHall = hall ? movie.hall === hall : true;
    return matchesQuery && matchesHall;
  });

  return (
    <main className="flex flex-col gap-6 px-4 sm:px-8 sm:gap-8 lg:px-20 ">
      <FeaturedMovie />
      <MovieSearch count={filteredMovies.length} />
      <HallsCategory q={q} hall={hall} />
      <AllMovies movies={filteredMovies} />
    </main>
  );
};