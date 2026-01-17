import React from 'react'
import CircularGallery from './Gallery'
import Button1 from './button1';


const Hero2 = () => {
  return (
       <div className='bg-black h-screen w-full '>
        <div style={{ height: '600px', position: 'relative' }}>
        <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}/>
      </div>
        <a  href="/host"><Button1 /></a>
       </div>
  )
}

export default Hero2