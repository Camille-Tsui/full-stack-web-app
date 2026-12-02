import MovieList from "@/components/MovieList";



export default function Home() {
  return (
    <main>
      <MovieList/>
    </main>
  )
}


// const API = "https://rickandmortyapi.com/api/character";

// interface Character {
//   id: number;
//   name: string;
//   image: string;
// }

// interface ListResponse {
//   results: Character[];
// };

// const Home = async () => {
//   const response = await fetch(API);
//   const data: ListResponse = await response.json();

//   return (
//     <main className="max-w-5xl mx-auto p-6">
//       <h2 className="text-2xl font-bold text-slate-900">Movies</h2>
//       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
//         {data.results.map((character) => (
//           <Link href={"/character/" + character.id} key={character.id}>

//           <article key={character.id}
//           className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center">
//             <img src={character.image} alt={character.name} className="w-24 h-24 rounded-full"/>
//             <p className="mt-2 text-sm font-semibold text-slate-900 text-center">
//               {character.name}
//             </p>
//             <p className="text-xs text-slate-400">#{character.id}</p>
//           </article>
//           </Link>
//         ))}
//       </div>
//     </main>
//   );
// };

// export default Home;