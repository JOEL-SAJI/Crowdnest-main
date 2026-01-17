import React from 'react' 
import Logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <nav className="fixed font-poppins w-full z-10 top-3 left-0 bg-transparent p-4">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="text-white text-2xl font-bold">
          <img src={Logo} alt="Logo" className="h-12 w-37" />
        </a>
        <ul className="flex space-x-10 pr-150">
          <li>
            <a href="/events" className="text-white hover:text-gray-300 transition duration-300 ">
              Home
            </a>
          </li>
          <li>
            <a href="/clubs" className="text-white hover:text-gray-300 transition duration-300">
              Cart
            </a>
          </li>
          <li>
            <a href="/login" className="text-white hover:text-gray-300 transition duration-300">
              Login
            </a>
          </li>
          <li>
            <a href="/host" className="text-white hover:text-gray-300 transition duration-300">
              Host
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
