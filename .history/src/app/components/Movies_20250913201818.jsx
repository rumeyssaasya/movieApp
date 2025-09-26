"use client"
import React from 'react'

const Movies = ({dt}) => {
    const imgUrl = `https://api.themoviedb.org/3/movie/${dt.id}/images`
    console.log(dt,"dt")
  return (
    <div className='min-w-[400px] h-[300px]'>
        <Image src={imgUrl}/>
        <h2>{dt.title}</h2>
    </div>
  )
}

export default Movies