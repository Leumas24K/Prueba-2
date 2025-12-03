import React from 'react'
import logo from '../assets/svg/logo.svg'
import facebook from '../assets/svg/icon-facebook.svg'
import x from '../assets/svg/icon-twitter.svg'
import pinterest from '../assets/svg/icon-pinterest.svg'
import instagram from '../assets/svg/icon-instagram.svg'

const Footers = () => {
  return (
    <div className='bg-black  mt-30 px-30 py-10 flex flex-col gap-5'>

        <div className='flex justify-between '>

            <figure>
                <img src={logo} alt="" />
            </figure>

            <div className='flex gap-5'>
                <a href="#"><img src={facebook} alt="" /></a>
                <a href="#"><img src={x} alt="" /></a>
                <a href="#"><img src={pinterest} alt="" /></a>
                <a href="#"><img src={instagram} alt="" /></a>
            </div>

        </div>

        <div className='flex justify-between'>
        
            <div className=' flex gap-10 text-white'>   

                <a href="#">About</a>
                <a href="#">Careers</a>
                <a href="#">Events</a>
                <a href="#">Products</a>
                <a href="#">Support</a>

            </div>

            <h4 className='text-gray-400'>© 2021 Loopstudios. All rights reserved.</h4>


        </div>
      
    </div>
  )
}

export default Footers
