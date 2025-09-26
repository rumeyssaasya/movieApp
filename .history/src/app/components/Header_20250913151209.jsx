import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className=''>
        <div>MovieApp</div>
        <div>
            <IoSearchOutline/>
            <input type="text" placeholder='Search...' />
        </div>
    </div>
  )
}

export default Header