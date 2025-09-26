import React from 'react'
import { IoSearchOutline } from "react-icons/io5";
import MenuItem from './MenuItem';
import ThemeComp from './ThemeComp';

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
    <div className="flex items-center gap-7 h-20 p-5">
      <div className="text-[40px] font-semibold text-white  bg-indigo-700 rounded-lg px-2">MovieApp</div>
      <div className="flex flex-1 items-center gap-2 border border-gray-300 bg-white p-3 rounded-lg">
        <input
          type="text"
          placeholder="Arama Yapınız..."
          className="flex-1 outline-none text-gray-700 bg-gray-400"
        />
        <IoSearchOutline size={20} className="text-gray-700" />
      </div>
      <ThemeComp/>
      {
        menu.map((mn,i)=>(
            <MenuItem mn={mn} key={i}/>
        ))
      }
    </div>
  )
}

export default Header