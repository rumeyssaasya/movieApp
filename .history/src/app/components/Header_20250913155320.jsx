import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className='flex items-center justify-between h-20 bg-indigo-400 '>
        <div className='ml-10 text-[40px] font-[600] text-white'>MovieApp</div>
        <div className='ml-200 flex flex-1 items-center gap-2 border-1 mr-10 bg-white'>
            <input className='outline-none border-none flex-2' type="text"  placeholder='Search...' />
            <IoSearchOutline/>
        </div>
    </div>
  )
}

export default Header