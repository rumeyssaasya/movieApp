import React from 'react'

const Page = async({params}) => {
    const keyword = params.keyword;
    const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=`)
    console.log(keyword)
  return (
    <div>page</div>
  )
}

export default Page