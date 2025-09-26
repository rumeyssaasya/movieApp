import React from 'react'

const page = async ({searchParams}) => {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${searchParams.genre? "movie/" + searchParams.genre: "trending/all/day"}?api_key=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNGMxNGJkNjEyMmZmMzg2NzU1MWE1N2MzZWI2YTIyNSIsIm5iZiI6MTc1Nzc3MzQxMS41MTAwMDAyLCJzdWIiOiI2OGM1N2U2Mzk4N2FjNDVjZDM0Y2EyY2IiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.tgW-B5xa0lwnEUxBVRBEwtG5fXs3Te85qZrZVKFr2Yo&?language=en-US&page=1`,{next: {revalidate:10000}})

  console.log(searchParams.genre,"searchparams")
  return (
    <div>
      veri çekme
    </div>
  )
}

export default page