import React from 'react'
import Image from './Image'


const Section_images = () => {

  return (

    <div>

        <div className='flex justify-between justify-items-center m-30'>

            <h1 className='text-4xl font-light'>OUR CREATIONS</h1>
            <a className='border border-black px-15 py-2 font-light' href="#">SEE ALL</a>

        </div>

        <div>

         <Image/>     

        </div>

        
      
    </div>
  )
}

export default Section_images
