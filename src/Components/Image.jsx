import React from 'react'
import photo1 from '../assets/desktop/image-deep-earth.jpg'
import photo2 from '../assets/desktop/image-night-arcade.jpg'
import photo3 from '../assets/desktop/image-soccer-team.jpg'
import photo4 from '../assets/desktop/image-grid.jpg'
import photo5 from '../assets/desktop/image-from-above.jpg'
import photo6 from '../assets/desktop/image-pocket-borealis.jpg'
import photo7 from '../assets/desktop/image-curiosity.jpg'
import photo8 from '../assets/desktop/image-fisheye.jpg'

const Image = () => {

  return (
    <div className=' flex flex-col gap-5'>
        <figure className='flex gap-5 items-center px-30'>
            <img src={photo1} alt="" />
            <img src={photo2} alt="" />
            <img src={photo3} alt="" />
            <img src={photo4} alt="" />
        </figure>

        <figure className='flex gap-5 items-center px-30'>
            <img src={photo5} alt="" />
            <img src={photo6} alt="" />
            <img src={photo7} alt="" />
            <img src={photo8} alt="" />
        </figure>
    </div>

  )
}


export default Image
