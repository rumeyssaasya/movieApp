import React, {useState,useTheme} from 'react'
import { IoMdMoon } from "react-icons/io";
import { MdLightMode } from "react-icons/md";

const ThemeComp = () => {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()
  return (
    <div>
        <IoMdMoon className='cursor-pointer' size={30}/>
    </div>
  )
}

export default ThemeComp