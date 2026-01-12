import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
  return (
    <div className="text-center">
      <div className='flex flex-col gap-5 my-10'> 
      <span className=" mx-auto px-4 py-2 rounded-full bg-gray-200  text-[#ce0000] font-medium ">Top Delicious Recipes Book</span>
      <h1 className="text-5xl font-semibold">Search it, Note it, Cook it <br/> <span className='text-[#b00000]'>Enjoy it</span></h1>
      <p className='text-md text-gray-700 '>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium eaque atque nulla ipsa iure.</p>
      <div className='flex justify-center'>
        <input type="text" placeholder="Search Recipes" className="border-2 px-5 border-gray-300 text-md text-gray-800 rounded-lg p-2 w-1/2"/>
        <Button className="bg-[#b00000] hover:bg-[#ce0000] text-white px-4 py-2 rounded-lg mx-2 my-1"><Search/></Button>
      </div>
      <div className='flex items-center justify-center gap-2'>
        <div className='w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400 hover:border-solid hover:cursor-pointer' ></div>
      </div>
      </div>
    </div>
  )
}

export default HeroSection