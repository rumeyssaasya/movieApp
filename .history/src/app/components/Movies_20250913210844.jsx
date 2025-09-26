"use client"
import React from 'react'
import Image from "next/image";

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='ml-3 min-w-[420px] h-[200px] relative img-container' >
        <Image 
        src={`https://image.tmdb.org/t/p/original${dt.backdrop_path || dt.poster_path}`} 
        alt={dt.title}
        width={410}
        height={200}
        />
        <div className='text-[20px] font-bold w-[410px] text-white p-2 absolute bottom-0'>{dt.title}</div>
    </div>
  )
}

export default Movies