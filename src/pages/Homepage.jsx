import { Download } from 'lucide-react'
import React from 'react'

const Homepage = () => {
  return (
    <div>
        <div className='text-blue-700 text-5xl'>Homepage</div>

        <a href="/about"> About </a>

        <Download />
    </div>
  )
}

export default Homepage