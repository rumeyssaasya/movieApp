import React from 'react'

const page = async ({searchParams}) => {
  const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=&language=en-US&page=1`,{next: {revalidate:10000}})

  console.log(res,"searchparams")
  return (
    <div>
      veri çekme
    </div>
  )
}

export default page