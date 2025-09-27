import React from 'react'
import Image from 'next/image'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { SiGoogle } from 'react-icons/si'

export default function ProfileCard() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 w-96 max-w-sm mx-auto flex flex-col items-center shadow-lg text-white ">
      <h2 className="text-xl font-bold mb-4 self-start">
        <span className="text-orange-500">T</span>
        <span className="text-white">ewan</span>
      </h2>
      <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-orange-500">
        <Image
          src="/images/me.jpg"
          alt="Profile Avatar"
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <p className="text-xl text-white mb-1">STU ID: 6652410012</p>
      <p className=" text-gray-400 font-semibold mb-6">Fullstack Web Developer</p>

      <div className="flex space-x-4 mb-8">
        <a href="#" className="p-3 bg-gray-700 hover:bg-orange-500 rounded-full transition-colors duration-300">
          <FaFacebookF className="w-5 h-5 text-white" />
        </a>
        <a href="#" className="p-3 bg-gray-700 hover:bg-orange-500 rounded-full transition-colors duration-300">
          <FaXTwitter className="w-5 h-5 text-white" />
        </a>
        <a href="#" className="p-3 bg-gray-700 hover:bg-orange-500 rounded-full transition-colors duration-300">
          <FaInstagram className="w-5 h-5 text-white" />
        </a>
        <a href="#" className="p-3 bg-gray-700 hover:bg-orange-500 rounded-full transition-colors duration-300">
          <FaLinkedinIn className="w-5 h-5 text-white" />
        </a>
        <a href="#" className="p-3 bg-gray-700 hover:bg-orange-500 rounded-full transition-colors duration-300">
          <SiGoogle className="w-5 h-5 text-white" />
        </a>
      </div>

      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-md shadow-lg transition-colors duration-300">
        HIRE ME !
      </button>
    </div>
  )
}
