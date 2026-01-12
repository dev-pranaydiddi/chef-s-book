import React from 'react'
import HeroSection from './HomeComponents/HeroSection'
import Navbar from '../partial/Navbar'
import CategoryCarousel from './HomeComponents/CategoryCarousel'
import LatestRecipes from './HomeComponents/LatestRecipes'
import Footer from './HomeComponents/Footer'
import useGetAllRecipes from '@/hooks/useGetAllRecipes.js'

function Home() {
  useGetAllRecipes();
  return (
    <>
    <Navbar/>
    <HeroSection />
    <CategoryCarousel />
    <LatestRecipes />
    <Footer/>
    </>
  )
}

export {Home} 