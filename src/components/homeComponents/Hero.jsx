import React from 'react'

const Hero = () => {
  return (
    <section className='relative'>
      
        <div className='w-full h-[88dvh] overflow-hidden flex items-center'>
            <img className='w-full' src="https://images.unsplash.com/photo-1433838552652-f9a46b332c40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Travel Photo" />
        </div>

        <div className='absolute top-0 w-full h-[88dvh] bg-black opacity-50'>
        </div>

        <div className='absolute top-0 py-40'>
            <div className='w-1/2 mx-auto text-white text-center'>

                <h1 className='text-5xl font-bold'>Plan your trip with Clove Trip</h1>

                <p className='text-xl mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel debitis dolores earum autem repellendus, tempora beatae reiciendis possimus blanditiis totam, placeat vero ex suscipit sint, adipisci minus? Omnis, saepe quod!</p>

               <button className='text-lg bg-purple-500 py-2 px-8 text-white rounded hover:cursor-pointer hover:bg-purple-700 mt-12'>Get Started</button>
            </div>
        </div>

    </section>
  )
}

export default Hero
