import React from 'react'

const getMovie = async(id) => {
  const res =await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=`)
}

const DetailPage = async({params}) => {
    const id = params.id;
    const movieDetail = await getMovie(id)

    console.log(id)
  return (
    <div>
      
    </div>
  )
}

export default DetailPage