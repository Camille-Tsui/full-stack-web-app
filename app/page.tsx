import MovieList from "@/components/MovieList";



export default function Home() {
  return (
      <main className="flex flex-col items-center">
      <h1 className="text-3xl font-extrabold mt-8">Movies</h1>
        <MovieList/>
    </main>
  )
}
