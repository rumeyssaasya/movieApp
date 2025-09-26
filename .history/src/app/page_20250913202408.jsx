import React from 'react'
import Movies from './components/Movies';

const Page = async({searchParams}) => {

  const res = await fetch(`https://api.themoviedb.org/3/${searchParams.genre ? "movie/" + searchParams.genre : "trending/all/day"}?api_key=d4c14bd6122ff3867551a57c3eb6a225&language=en-US&page=1`,
    {next: {revalidate:10000}})  

  const data = await res.json(); 

  const img = await fetch(`https://api.themoviedb.org/3/movie/${data.id}/images?api_key=d4c14bd6122ff3867551a57c3eb6a225`)
  const imgDt= await img.json()
  
  console.log(data,"searchparams")
  return (
    <div>
      {
        data?.results?.map((dt,img,i) =>(
          <Movies key={i} dt={dt} img = {img}/>
        ))
      }
    </div>
  )
}

export default Page