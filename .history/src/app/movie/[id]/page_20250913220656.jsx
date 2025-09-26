import React from 'react'
import Image from "next/image";

const getMovie = async(id) => {
  const res =await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=d4c14bd6122ff3867551a57c3eb6a225`)
  return await res.json()
}

const DetailPage = async({params}) => {
    const id = params.id;
    const movieDetail = await getMovie(id)

    console.log(id)
  return (
    <div className='flex flex-row justify-start gap-10 m-10'>
      <div className=''>
        <Image className=''
                src={`https://image.tmdb.org/t/p/original${movieDetail?.backdrop_path || movieDetail?.poster_path}`} 
                alt={movieDetail?.title}
                width={800}
                height={800}
                />
        </div>        
        <div className='w-200'>      
          <h1>{movieDetail.title }</h1> 
          {movieDetail.overview}
          {movieDetail.release_date}

        </div>  
      
    </div>
  )
}

export default DetailPage