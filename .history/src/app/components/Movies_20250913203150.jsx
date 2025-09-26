"use client"
import React from 'react'

const Movies = ({dt}) => {
    const imgUrl = `https://image/tmdb.org/t/p/original/${dt.backdrop_path}`
    console.log(dt,"dt")
  return (
    <div className='min-w-[400px] h-[300px]'>
        <Image src={`https://image/tmdb.org/t/p/original/${dt.backdrop_path}`}/>
        <h2>{dt.title}</h2>
    </div>
  )
}

export default Movies