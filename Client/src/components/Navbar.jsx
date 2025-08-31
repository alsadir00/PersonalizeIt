import React, { useState,useContext } from 'react'
import { MainContext } from '../context/MainContext'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

  const [moon,setMoon] = useState(true)
  const {dark, setDark} = useContext(MainContext)


  const control = () => {
    setMoon(!moon); 
    setDark(!dark);
  }


  return (
    <div className={`  bg-transparent rounded-xl h-15 ${dark ? "text-[#5fd9d9]" : "text-[#5b798bff] border-[#5b798bff]"} flex  items-center justify-between  mx-7 border  sm:border-none px-3 lg:px-10 py-1.5`}>
      <Link to='/' className='flex items-center cursor-pointer'>
        <p className='text-2xl '>Pers</p>
        <h1 className='text-2xl font-bold'>IT</h1>
      </Link>
      <div className='flex gap-2'>
          {/* <div className='flex items-center justify-center cursor-pointer' onClick={control}>
          {
            moon ? 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
            </svg> :
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
            </svg>
          }
        </div> */}
          <div className='flex items-center group relative '>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 cursor-pointer">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
          </svg>
          <div className={` hidden group-hover:block absolute shadow-lg right-0 top-12  ${dark ? "bg-[#5b798bff]" : "bg-[#f0ffff]"} transition-all duration-300 rounded-xl px-3 py-2 w-[150px] `}>
            <div className='flex flex-col gap-2  '>
             <Link to='/add-admin' className='font-bold  transition-all duration-300 border-[#008080 ] px-2 py-1 rounded-md'>Add Admin</Link> 
             <p className='font-bold hover:border transition-all duration-300 border-[#008080 ] px-2 py-1  rounded-md'>Logout</p>
              
            </div>
          
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Navbar
