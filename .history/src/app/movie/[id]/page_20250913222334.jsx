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
    <div className='relative p-7 min-h-screen'>
        <Image style={{objectFit:'cover'}} 
          fill
          src={`https://image.tmdb.org/t/p/original${movieDetail?.backdrop_path || movieDetail?.poster_path}`} 
          alt={movieDetail?.title}
        />       
        <div className='absolute bg-black/50 w-2/5 rounded-xl p-3'>
          <div className='text-white text-4xl font-bold my-3 text-center'>{movieDetail.title }</div>
          <div className=' text-white font-bolder text-xl'>{movieDetail.overview }</div>
          <div className='my-3 text-white'>{movieDetail?.vote_average}/10 - {movieDetail?.release_date}</div>
          <div className='my-2 border w-24 p-2 rounded-md text-center text-lg text-white cursor-pointer hover:bg-white hover:text-black hover:border-black'>Trail</div>
        </div>  
      
    </div>
  )
}

export default DetailPage