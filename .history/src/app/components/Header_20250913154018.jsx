import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className='flex items-center justify-between gap-40 h-20 bg-indigo-300 '>
        <div>MovieApp</div>
        <div className='flex items-center gap-2 border-1'>
            <input type="text" placeholder='Search...' />
            <IoSearchOutline/>
        </div>
    </div>
  )
}

export default Header