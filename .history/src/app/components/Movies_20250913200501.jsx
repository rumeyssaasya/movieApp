"use client"
import React from 'react'

const Movies = ({dt}) => {
    console.log(dt,"dt")
  return (
    <div>
        <div>{dt.poster_path}</div>
        <h2>{dt.title}</h2>
    </div>
  )
}

export default Movies