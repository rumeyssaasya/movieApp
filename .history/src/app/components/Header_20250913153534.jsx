import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className='flex items-center gap-20 h-20 bg-oklch(55.2% 0.016 285.938) '>
        <div>MovieApp</div>
        <div className='flex items-center gap-2 border-1'>
            <input type="text" placeholder='Search...' />
            <IoSearchOutline/>
        </div>
    </div>
  )
}

export default Header