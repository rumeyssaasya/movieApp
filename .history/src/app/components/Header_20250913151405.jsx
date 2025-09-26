import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className='flex items-center gap-3'>
        <div>MovieApp</div>
        <div className='flex items-center gap-2'>
            <IoSearchOutline/>
            <input type="text" placeholder='Search...' />
        </div>
    </div>
  )
}

export default Header