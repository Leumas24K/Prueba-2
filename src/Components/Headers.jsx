import React from 'react'
import logo from '../assets/svg/logo.svg'

const Headers = () => {

    return (

        <div className="bg-[url('./assets/desktop/image-hero.jpg')] h-screen bg-cover bg-center">

            <div className='flex justify-between items-center px-35 py-25'>

                <figure>

                    <img src={logo} alt="Logo Loopstudios" />

                </figure>

                <div className=' flex gap-10 text-white'>

                    <a href="#">About</a>
                    <a href="#">Careers</a>
                    <a href="#">Events</a>
                    <a href="#">Products</a>
                    <a href="#">Support</a>

                </div>

            </div>

            <div className='pr-80 px-35 place-items-start '>

                <h1 className='border-2 px-3 py-2 text-8xl font-extralight text-white '>IMMERSIVE EXPERIENCES THAT DELIVER</h1>

            </div>

        </div>


    )
}

export default Headers
