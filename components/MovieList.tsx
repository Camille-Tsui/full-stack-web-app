'use client'

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";


interface Movie {
  id: number;
  title: string;
}

interface ListResponse {
  results: Movie[];
};

const MovieList = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  // getting id and title data from supabase
  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      const {data, error} = await supabase.from('movies').select('id, title');
      if (error) {
        console.error(error);
      } else if (data) {
        setMovies(data);
      }
      setLoading(false);
    };

    loadMovies();
    console.log("Movies:", movies);
  }, []);

  // loading screen when list isent fully loaded yet
  if (loading) return (
        <div className="flex justify-center">
            <p className="text-sm text-slate-400 mt-4">Loading…</p>
        </div>
  )

  // returns the movie list
  return (
      <ul className="w-lg bg-white rounded-xl border border-slate-200 mt-4">
        {movies.map((movie) => (
          <Link href={"/movie/" + movie.id} key={movie.id}>

          <li className="flex p-2 border-b border-slate-200 font-medium hover:text-blue-500" key={movie.id}>{movie.title}</li>
          </Link>
        ))}
        </ul>
  );
}

export default MovieList;