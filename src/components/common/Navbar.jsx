import React from 'react'

const Navbar = () => {
  return (
    <header>
        {/* left part  */}
        <div>
            
            <div>
              <img className='w-14 h-14' src="/logo.jpeg" alt="Clove Trip Logo" />
            </div>

            <span>Clove Trip</span>

        </div>

        {/* right part */}
        <div>
            <nav>
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </nav>

            <button>Login</button>
        </div>
    </header>
  )
}

export default Navbar