import { cache } from "react";
import { hallIds, SHOWTIMES } from "../constants/halls";

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  overview?: string;
  genre_ids: number[];
};

export type Credits = { cast: { id: number; name: string }[] };

export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;
    const separator = path.includes("?") ? "&" : "?";
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}${separator}api_key=${apiKey}`, { next: { revalidate: 3600 } });
    if (!response.ok) {
      throw new Error(`TMDB request failed: ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");
  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});

export type MovieDetail = Omit<Movie, "genre_ids" | "hall"> & {
  runtime?: number;
  genres?: { id: number; name: string }[];
  tagline?: string;
  hall?: string;
  time?: string;
  credits?: Credits;
};

export const getMovieById = cache(async (id: string) => {
  const [movie, nowPlaying] = await Promise.all([
    requestMovieData<MovieDetail>(`${id}?append_to_response=credits`),
    getNowPlayingMovies(),
  ]);

  const slot = nowPlaying.find((m) => m.id === Number(id));

  return { ...movie, hall: slot?.hall, time: slot?.time };
});

export const getMovieCredits = cache(async (id: string | number) => {
  return requestMovieData<Credits>(`${id}/credits`);
});

export const getTrailerKey = cache(async (id: string | number) => {
  const { results } = await requestMovieData<{ results: { key: string; site: string; type: string }[] }>(`${id}/videos`);
  const videos = results.filter((v) => v.site === "YouTube");
  return (videos.find((v) => v.type === "Trailer") ?? videos[0])?.key;
});