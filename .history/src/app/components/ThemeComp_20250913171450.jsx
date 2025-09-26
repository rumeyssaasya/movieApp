"use client"
import React, {useState,useEffect} from 'react'
import { useTheme } from 'next-themes'
import { IoMdMoon } from "react-icons/io";
import { MdLightMode } from "react-icons/md";

const ThemeComp = () => {
    const [mounted, setMounted] = useState(false)
    const { systemTheme,theme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])
    
    const themeMode = theme=== "system" ? systemTheme:theme

  return (
    <div>
        {
            mounted &&(
                themeMode === "dark" ? 
                    <MdLightMode onClick={()=> setTheme('light')} className='cursor-pointer' size={30}/>:
                    <IoMdMoon onClick={()=> setTheme('dark')} className='cursor-pointer' size={30}/>
            )
        }
  
    </div>
  )
}

export default ThemeComp