"use client"
import React from 'react'
import Image from "next/image";
import  {useRouter}  from 'next/navigation';

const Movies = ({dt}) => {
    const router = useRouter()
    console.log(dt,"dt")
  return (
    <div onClick={()=> router.push(`/movie/${dt?.id}`)} className='ml-3 min-w-[410px] h-300 relative img-container cursor-pointer ' >
        <Image className='rounded-2xl'
        src={`https://image.tmdb.org/t/p/original${dt?.backdrop_path || dt?.poster_path}`} 
        alt={dt?.title}
        width={410}
        height={200}
        />
            <div className=' text-white  bg-black/40 rounded-2xl absolute bottom-0  w-full h-full flex flex-col justify-end opacity-0 hover:opacity-100'>

                <div className='text-[20px] font-bold px-3 ml-1'>
                    {dt?.title}
                </div>
                <div className=' mt-1 px-2 w-fit mb-1 ml-1'>
                    {dt?.vote_average}/10
                </div>
                <div className='ml-2 mt-2 text-white absolute top-0  w-full h-full flex       justify-start opacity-0 hover:opacity-100'>{dt?.release_date}</div>
            </div>
        </div>
  )
}

export default Movies