import React from 'react'

const page = ({searchParams}) => {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${searchParams.genre? "movie/" + searchParams.genre: "trending/all/day"}?api_key=`)

  console.log(searchParams.genre,"searchparams")
  return (
    <div>
      veri çekme
    </div>
  )
}

export default page