import React from 'react'

const Tabs = () => {
    const tabs = [
        {
            name:"En Populer",
            url: "popular"
        },
        {
            name:"En Son",
            url: "latest"
        },
        {
            name:"Yakında Gelecekler",
            url: "upcoming"
        }

    ]
  return (
    <div className='p-5 my-3 bg-gray-100 dark:bg-gray-500'>Tabs</div>
  )
}

export default Tabs