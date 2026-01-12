import React from 'react'
import { useNavigate } from 'react-router-dom'

function Footer() {

    const navigate = useNavigate();

  return (
    <div>
        
        <footer class="bg-[#762626] text-gray-200">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex flex-col sm:flex-row justify-between">
      
      <div class="mb-6 sm:mb-0">
        <h2 class="text-xl font-bold">Chef's Book</h2>
        <p class="mt-2 text-sm">
          Discover new recipes, share your favorites, and explore the world of culinary arts with Recipe Haven.
        </p>
      </div>
      
      <div class="flex flex-col sm:flex-row gap-8">
        <div>
          <h3 class="text-lg font-semibold">Quick Links</h3>
          <ul class="mt-2 space-y-2">
            <li><a href="#" onClick={()=>navigate('/')} class="hover:underline">Home</a></li>
            <li><a href="#" class="hover:underline">Browse Recipes</a></li>
            <li><a href="#" class="hover:underline">Submit Recipe</a></li>
            <li><a href="#" class="hover:underline">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-semibold">Follow Us</h3>
          <ul class="mt-2 flex space-x-4">
            <li><a href="#" class="hover:text-gray-400">Facebook</a></li>
            <li><a href="#" class="hover:text-gray-400">Instagram</a></li>
            <li><a href="#" class="hover:text-gray-400">Pinterest</a></li>
            <li><a href="#" class="hover:text-gray-400">Twitter</a></li>
          </ul>
        </div>
      </div>
    </div>
    
    <div class="mt-8 border-t border-gray-700 pt-6 text-sm text-center">
      <p>&copy; 2024 Chef's Book. All rights reserved.</p>
    </div>
  </div>
</footer>

    </div>
  )
}

export default Footer