"use client"
import React from 'react'
import Image from "next/image";

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='ml-3 min-w-[420px] relative img-container cursor-pointer bg-black/40 rounded-2xl' >
        <Image 
        src={`https://image.tmdb.org/t/p/original${dt.backdrop_path || dt.poster_path}`} 
        alt={dt.title}
        width={410}
        height={200}
        />
        <div className='w-[410px]'>
            <div className=' text-white  absolute bottom-0  w-full h-full flex flex-col justify-end opacity-0 hover:opacity-100'>

                <div className='text-[20px] font-bold px-3 '>
                    {dt.title}
                </div>
                <div className=' mt-1 px-2 w-fit'>
                    {dt.vote_average}/10
                </div>
                <div className=' text-white absolute top-0  w-full h-full flex       justify-start opacity-0 hover:opacity-100'>{dt.release_date}</div>
            </div>
        </div>
    </div>
  )
}

export default Movies