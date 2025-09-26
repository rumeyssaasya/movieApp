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
        <div className=' text-white px-3 py-3  absolute bottom-0'>
            <div className='text-[20px] font-bold  bg-black/50 rounded-2xl'>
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