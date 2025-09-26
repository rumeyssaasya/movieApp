"use client"
import React from 'react'
import Image from "next/image";

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='mx-3 min-w-[400px] h-[300px]'>
        <Image 
        src={`https://image.tmdb.org/t/p/original${dt.backdrop_path || dt.poster_path}`} 
        alt={dt.title}
        width={400}
        style={{ width: '100%', height: 'auto' }}
        />
        <h2>{dt.title}</h2>
    </div>
  )
}

export default Movies