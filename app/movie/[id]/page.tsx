

import Link from "next/link"
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";

interface Detail {
    id: number;
    title: string;
    release_year: number;
    actors: string[];
}

interface PageProps {
    params: Promise<{ id: string }>;
}

const DetailPage = async ({ params }: PageProps) => {
  const { id } = await params;

  const { data: detail, error } = await supabase.from("movies").select("*").eq("id", id).single<Detail>();

  if (error || !detail) {
    console.error(error);
    return notFound();
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link
        href="/"
        className="text-sm font-semibold text-blue-700 hover:underline"
      >
        ← Back to all
      </Link>

      <article className="flex flex-col items-center bg-white rounded-xl border border-slate-200 p-8 mt-4">
        <h1 className="text-3xl font-extrabold">{detail.title}</h1>
        <p>{detail.release_year}</p>

        <h2 className="text-xl font-bold mt-5">Actors</h2>
        <ul>
            {detail.actors?.map((actor) => (
                <li key={actor}>- {actor}</li>
            ))}
        </ul>
        {/* <h1 className="text-2xl font-bold">{detail.title}</h1>
        <p className="text-slate-500 mt-1">Released: {detail.release_year}</p>

        <h2 className="font-semibold mt-6 mb-2">Cast</h2>
        <ul className="list-disc list-inside">
          {detail.actors?.map((actor) => (
            <li key={actor}>{actor}</li>
          ))}
        </ul> */}
      </article>
    </main>
  );
};


export default DetailPage;