"use client"
import React from 'react'
import Image from "next/image";

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='ml-3 min-w-[420px] relative img-container cursor-pointer' >
        <Image 
        src={`https://image.tmdb.org/t/p/original${dt.backdrop_path || dt.poster_path}`} 
        alt={dt.title}
        width={410}
        height={200}
        />
        
        <div className=' text-white p-4  absolute bottom-0  w-full h-full flex flex-col justify-end opacity-0 hover:opacity-100'>
            <div className=' text-white mt-1 ml-1 px-2  absolute top-0 bg-black/30 rounded-2xl w-full h-full flex justify-start opacity-0 hover:opacity-100'>{dt.release_date}</div>
            <div className='text-[20px] font-bold px-3 bg-black/50 rounded-2xl'>
                {dt.title}
            </div>
            <div className=' bg-black/70 rounded-2xl mt-1 px-2 w-fit'>
                 {dt.vote_average}/10
            </div>
        </div>
    </div>
  )
}

export default Movies