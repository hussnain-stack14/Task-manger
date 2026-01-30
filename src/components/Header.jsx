import React from 'react'

function Header() {
    
  return (
    <header >
      <div className='flex justify-between items-center h-20 bg-blue-500 text-white px-8'>
        <nav >
        <h1>Task Manager</h1>
      </nav>
      <div className='flex gap-4 '>
        <button className="hover:text-yellow-300 hover:cursor-pointer "><i class="fa-solid fa-moon "></i></button>
        <button className="hover:text-yellow-300 hover:cursor-pointer "><i class="fa-regular fa-bell"></i></button>
        <button className="hover:text-yellow-300 hover:cursor-pointer "><i class="fa-solid fa-user"></i></button>
      </div>
      </div>
    </header>
  )
}



export default Header