import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className="flex items-center justify-between h-20 bg-indigo-400 px-10">
      {/* Logo */}
      <div className="text-[40px] font-semibold text-white">MovieApp</div>

      {/* Search bar */}
      <div className="ml-[200px] flex flex-1 max-w-[400px] items-center gap-2 border border-gray-300 bg-white px-3 py-2 rounded flex-1">
        <input
          type="text"
          placeholder="Search..."
          className="flex-2 bg-transparent outline-none focus:ring-0 focus:border-0"
        />
        <IoSearchOutline className="text-gray-700" />
      </div>
    </div>
  )
}

export default Header