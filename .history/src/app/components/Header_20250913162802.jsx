import React from 'react'
import { IoSearchOutline } from "react-icons/io5";
import MenuItem from './MenuItem';

const Header = () => {
    const menu =[{
        name:"About",
        url: "/about"
    },
    {
        name:"Sign In",
        url: "/login"        
    }
    ]

  return (
    <div className="flex items-center justify-between h-20 bg-indigo-400 px-10">
      {/* Logo */}
      <div className="text-[40px] font-semibold text-white">MovieApp</div>

      {/* Search bar */}
      <div className="ml-[200px] flex flex-1 w-[400px] items-center gap-2 border border-gray-300 bg-white px-3 py-2 rounded">
        <input
          type="text"
          placeholder="Search..."
          className="flex-2 bg-transparent outline-none focus:ring-0 focus:border-0"
        />
        <IoSearchOutline className="text-gray-700" />
      </div>
      {
        menu.map((mn,i)=>(
            <MenuItem mn={mn} key={i}/>
        ))
      }
    </div>
  )
}

export default Header