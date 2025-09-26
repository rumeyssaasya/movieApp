import React from 'react'

const page = async ({searchParams}) => {
const endpoint = searchParams.genre
  ? `movie/${searchParams.genre}`
  : "trending/all/day";

const res = await fetch(
  `https://api.themoviedb.org/3/${endpoint}?api_key=YOUR_API_KEY&language=en-US&page=1`,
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

export default page