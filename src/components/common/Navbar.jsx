import React from 'react'

const Navbar = () => {
  return (
    <header className='py-4 px-20 flex items-center justify-between'>
        {/* left part  */}
        <div className='flex items-center gap-4'>
            
            <div>
              <img className='w-14 h-14' src="/logo.jpeg" alt="Clove Trip Logo" />
            </div>

            <span className='text-4xl font-semibold '>Clove Trip</span>

        </div>

        {/* right part */}
        <div className='flex gap-20 items-center'>
            <nav className='space-x-10 text-lg [&>a]:hover:text-purple-500 [&>a]:hover:font-semibold'>
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </nav>

            <button className='text-lg bg-purple-500 py-2 px-8 text-white rounded hover:cursor-pointer hover:bg-purple-700'>Login</button>
        </div>
    </header>
  )
}

export default Navbar