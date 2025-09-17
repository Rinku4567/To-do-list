import React from 'react'

const Navbar = () => {
  return (
    <>
   
      <nav className='bg-gray-500 py-5 flex justify-between w-full'>
        <span className='font-bold mx-5 text-white'>Task Manager</span>
        <ul className='flex gap-5 mx-10'>
            <li className='cursor-pointer hover:font-bold transition-all text-white'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all text-white'>About</li>
            <li className='cursor-pointer hover:font-bold transition-all text-white'>Services</li>
        </ul>
      </nav>

     
    </>
  )
}

export default Navbar
