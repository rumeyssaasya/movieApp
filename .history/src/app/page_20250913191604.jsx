import React from 'react'

const page = async ({searchParams}) => {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${searchParams.genre ? "movie/" + searchParams.genre : "trending/all/day"+}?api_key=d4c14bd6122ff3867551a57c3eb6a225&language=en-US&page=1`,{next: {revalidate:10000}})
  const data = await res.json(); 

  console.log(data,"searchparams")
  return (
    <div>
      veri çekme
    </div>
  )
}

export default page