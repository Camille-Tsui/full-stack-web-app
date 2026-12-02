'use client'

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";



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

  if (loading) return <p>Loading movies...</p>;

  return (
    <main>
      <h1>Movies</h1>
      <ul>
        {movies.map((movie) => (
          // <li key={movie.id}>{movie.title}</li>
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
      <p>Test</p>
    </main>
  );
}

export default MovieList;