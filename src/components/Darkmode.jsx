import React from 'react';
import darkModeIcon from '../assets/darkmode.png';
import lightModeIcon from '../assets/lightmode.png';


const Darkmode = () => {
    const [theme,setTheme] = React.useState(localStorage.getItem("theme")? localStorage.getItem("theme") : "light");
    const element = document.documentElement;
    console.log(element);

    React.useEffect(()=>{
        if(theme === "dark"){
            element.classList.add("dark"); 
            localStorage.setItem("theme","dark");
        }else{
            element.classList.remove("dark");
            localStorage.setItem("theme","light");
        }  
       
    },[theme])            
  return (
    <div className='relative'>
        
        <img src={theme === "light" ? lightModeIcon : darkModeIcon} alt={theme === "light" ? "Light Mode" : "Dark Mode"}      className='w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 absolute left-0.5 bottom-0 z-10 ' onClick={()=>{setTheme(theme==="light" ? "dark" : "light")}} />
         <img src={theme === "dark" ? darkModeIcon : lightModeIcon} alt={theme === "dark" ? "Dark Mode" : "Light Mode"}  className='w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 ' onClick={()=>{setTheme(theme==="dark" ? "light" : "dark")}} /> 
        
    </div>
  )
}

export default Darkmode