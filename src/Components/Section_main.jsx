import React from 'react'
import image from '../assets/desktop/image-interactive.jpg'

const Section_main = () => {

    return (

        <div className="bg-white flex m-30">


            <div>

                <figure>
                    <img src={image} alt="" />
                </figure>

            </div>



            <div className=' bg-white w-1/2 flex flex-col gap-7 text-black pt-32 pl-20'>

                <h1 className='text-5xl font-light'>THE LEADER IN INTERACTIVE VR</h1>

                <p className='text-lg text-gray-400'>
                    Founded in 2011, Loopstudios has been producing world-class virtual reality
                    projects for some of the best companies around the globe. Our award-winning
                    creations have transformed businesses through digital experiences that bind
                    to their brand.
                </p>

            </div>







        </div>
    )
}

export default Section_main
