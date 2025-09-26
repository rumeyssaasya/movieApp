"use client"
import React from 'react'
import Image from "next/image";

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='ml-3 min-w-[420px] relative img-container' >
        <Image 
        src={`https://image.tmdb.org/t/p/original${dt.backdrop_path || dt.poster_path}`} 
        alt={dt.title}
        width={410}
        height={200}
        />
        <div className=' text-white p-4  absolute bottom-0  bg-black/70 rounded-2xl'>
            <div className='text-[20px] font-bold px-3 '>
                {dt.title}
            </div>
            <div>
                {dt.popularity}
            </div>
        </div>
    </div>
  )
}

export default Movies