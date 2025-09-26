import React from 'react'

const Page = async({params}) => {
    const keyword = params.keyword;
    const res = await fetch(``)
    console.log(keyword)
  return (
    <div>page</div>
  )
}

export default Page