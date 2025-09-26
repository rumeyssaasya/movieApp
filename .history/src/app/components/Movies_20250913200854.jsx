"use client"
import React from 'react'

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div className='min-w-[400px] h-[300px]'>
        <img src={dt.backdrop_path} alt="" />
        <h2>{dt.title}</h2>
    </div>
  )
}

export default Movies