"use client"
import React, { useState } from 'react'
import { IoSearchOutline } from "react-icons/io5";
import MenuItem from './MenuItem';
import ThemeComp from './ThemeComp';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Header = () => {
    const [keyword, setKeyword]= useState('')
    const router = useRouter()
    const menu =[{
        name:"About",
        url: "/about"
    },
    {
        name:"Sign In",
        url: "/login"        
    }
    ]

    const searchFunc =(e)=>{
        if(e.key === "Enter" && keyword.length>=3){
            router.push(`/search/${keyword}`)
            setKeyword('')
        }
    }

  return (
    <div className="flex items-center gap-7 h-20 p-5">
      <div className="text-[40px] font-semibold text-white  bg-amber-600 rounded-lg px-3">MovieApp</div>
      <div className="flex flex-1 items-center gap-2 border border-gray-500 bg-transparent p-3 rounded-lg">
        <input
          type="text"
          placeholder="Arama Yapınız..."
          className="flex-1 outline-none text-white-500 "
          onChange={e => setKeyword(e.target.value)}
          onKeyDown={searchFunc}
          value={keyword}
          
        />
        <IoSearchOutline size={20} className="text-gray-500" />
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