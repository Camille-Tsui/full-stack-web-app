'use client'

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";


interface Movie {
  id: number;
  title: string;
  release_year: number;
  actors: string[];
}


const MovieList = () => {

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMovie, setEditMovie] = useState<Movie | null>(null);
  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [actors, setActors] = useState("");
  const [form, setForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  


  // getting id and title data from supabase
  const loadMovies = async () => {
      setLoading(true);
      const {data, error} = await supabase.from('movies').select('*').order('title');
      if (error) {
        console.error(error);
      } else if (data) {
        setMovies(data);
      }
      setLoading(false);
    };
  // load movies
  useEffect(() => {
    loadMovies();
  }, []);

  // For adding a new movie, shows the form
  const handleAdd = () => {
    setForm(true);
    setEditMovie(null);
    setTitle("");
    setReleaseYear("");
    setActors("");
  };
  
  // For editing a movie, shows the form 
  const handleEdit = (movie: Movie) => { 
    setForm(true);
    setTitle(movie.title);
    setReleaseYear(movie.release_year.toString());
    setActors(movie.actors.join(", "));
    setEditMovie(movie);
  }
  // Submits the form when users adds or edits a movie
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
  
  // Validation check for the movie title, to see if it is empty or not.
  const movietitle = title.trim();
  if (movietitle === "") {
    setError("Please enter a movie title.");
    return;
  }
  
  // Validation check for the release year, to see if it the year is empty, a number, not a negative number, and year is not future year.
  const year = Number(releaseYear);
  const currentYear = new Date().getFullYear();
  if (releaseYear.trim() === "" || !Number.isInteger(year) || year < 0 ||year > currentYear) {
    setError("Please enter a valid release year.");
    return;
  }

  // Validation check for the actors, to see if it's empty or not.
  // Actors are split by commas, and whitespaces are trimmed.
  const actorsList = actors
  .split(",").map((actor) => actor.trim()).filter((actor) => actor !== "");

  if (actorsList.length === 0) {
    setError("Please enter an actor.");
    return;
  }

  // Data to be saved to Supabase/Database.
  const movieData = {
    title: movietitle,
    release_year: year,
    actors: actorsList
  };

  setSaving(true);

  // Edit/Update the movie information.
  if (editMovie) {
    const { error } = await supabase
      .from("movies")
      .update(movieData)
      .eq("id", editMovie.id);

    if (error) {
      setError("Failed to update movie.");
      setSaving(false);
      return;
    } 
      setSuccess("Success! Movie has been updated.");
    } else {
  // Adds a new movie.
      const { error } = await supabase.from("movies").insert(movieData);
      if (error) {
        setError("Failed to add movie.");
        setSaving(false);
        return;
      }
      setSuccess("Success! Movie has been added.");
  }
  setSaving(false);
  setForm(false);
  setEditMovie(null);
  await loadMovies();
  };
  
  // Deletes movie from the list with a confirmation prompt asking the user if they are sure they want to delete the movie.
   const handleDelete = async (movie: Movie) => {
    if (!confirm("Are you sure you want to delete this movie?")){
      return;
    }
    setError("");
    setSuccess("");

    const { error } = await supabase.from('movies').delete().eq('id', movie.id);
    if (error) {
      setError("Failed to delete movie.");
      return;
    } else {
      setSuccess("Success! Movie has been deleted.");
      await loadMovies();
    }
  };


  // loading screen when list isent fully loaded yet
  if (loading) return (
        <div className="flex justify-center">
            <p className="text-sm text-slate-400 mt-4">Loading…</p>
        </div>
  )

    const inputClass = "w-full rounded-lg border border-slate-300 px-3 py-2";

  return (
    <div className="w-lg flex flex-col items-center">
      {!form && (
        <button onClick={handleAdd}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer">
           Add A Movie
        </button>
      )}

      {form && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-4 mt-4 space-y-3">
          <h2 className="text-lg font-bold">{editMovie ? "Edit movie" : "Add movie"}</h2>
          <input className={inputClass} placeholder="Movie Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className={inputClass} placeholder="Release Year" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
          <input className={inputClass} placeholder="Actors (comma to separate names)" value={actors} onChange={(e) => setActors(e.target.value)} />
          <div className="flex gap-2">
            <button type="submit" disabled={saving}
              className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer">
              {saving ? "Saving…" : "Save"}
            </button>
            <button type="button" onClick={() => setForm(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold cursor-pointer">
              Cancel
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-sm text-rose-600 mt-2 text-center">{error}</p>}
      {success && <p className="text-sm text-green-600 mt-2 text-center">{success}</p>}

      <ul className="bg-white rounded-xl border border-slate-200 mt-4">
        {movies.map((movie) => (
          <li className="flex items-center justify-between p-2 border-b border-slate-200 font-medium" key={movie.id}>
            <div>
              <Link href={"/movie/" + movie.id} className="hover:text-blue-500">{movie.title}</Link>
              <span className="text-slate-500"> ({movie.release_year})</span>
              <p className="text-sm text-slate-600 font-normal">{movie.actors?.join(", ")}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => handleEdit(movie)} className="text-sm font-semibold bg-blue-600 text-blue-50 p-2 rounded hover:bg-blue-700 cursor-pointer">Edit</button>
              <button onClick={() => handleDelete(movie)} className="text-sm font-semibold bg-red-600 text-blue-50 p-2 rounded hover:bg-red-700 cursor-pointer">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};  

export default MovieList;