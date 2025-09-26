import Movies from '@/app/components/Movies';
import React from 'react'

const Page = async({params}) => {
    const keyword = params.keyword;
    const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=d4c14bd6122ff3867551a57c3eb6a225&query=${keyword}&language=en-US&include_adult=false`)
    const data =await res.json();
    console.log(data?.results)
  return (
    <div>
        {
            !data?.results ?  
            <div className='font-bold text-black'>UPS..... We don't have the movie you search!!!</div> :
            <div className='flex flex-wrap items-center gap-2'>
                {
                data?.results?.map((dt,i) =>(
                    <Movies key={i} dt={dt} />
                ))
                }
            </div>
                
            
        }
    </div>
  )
}

export default Page