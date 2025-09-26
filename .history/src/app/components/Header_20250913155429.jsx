import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className='flex items-center justify-between h-20 bg-indigo-400 '>
        <div className='ml-10 text-[40px] font-[600] text-white'>MovieApp</div>
        <div className='ml-[200px] flex flex-1 items-center gap-2 border mr-10 bg-white px-3 py-2 rounded'>
            <input className='outline-none border-none flex-2' type="text"  placeholder='Search...' />
            <IoSearchOutline/>
        </div>
    </div>
  )
}

export default Header