import React from 'react'

const Page = async ({ searchParams }) => {
  const genre = searchParams?.genre || null;

  const endpoint = genre ? `movie/${genre}` : "trending/all/day";

  const res = await fetch(
  `https://api.themoviedb.org/3/${endpoint}?api_key=d4c14bd6122ff3867551a57c3eb6a225&language=en-US&page=1`,
  { next: { revalidate: 10000 } }
);

const data = await res.json();

  console.log(searchParams.genre,"searchparams")
  return (
    <div>
      veri çekme
    </div>
  )
}

export default Page