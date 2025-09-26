import React from 'react'

const page = ({params}) => {
    const keyword = params.keyword;
    console.log(keyword)
  return (
    <div>page</div>
  )
}

export default page