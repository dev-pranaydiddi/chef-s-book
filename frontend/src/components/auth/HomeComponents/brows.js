import Navbar from '@/components/partial/Navbar';
import React, { useEffect, useState } from 'react';
import SingleRecipe from '../Recipe Components/SingleRecipe';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import useSearchRecipes from '@/hooks/useSearchRecipes';

function Browse() {
  const { isLoading, error, searchedRecipes, setSearchQuery } = useSearchRecipes();
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = () => {
    setSearchQuery(searchInput);
  };

  useEffect(() => {
    if (searchInput === '') {
      setSearchQuery('');
    }
  }, [searchInput, setSearchQuery]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <div className="flex justify-center">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search Recipes"
            className="border-2 px-5 border-gray-300 text-md text-gray-800 rounded-lg p-2 w-1/2"
          />
          <Button
            onClick={handleSearch}
            className="bg-[#b00000] hover:bg-[#ce0000] text-white px-4 py-2 rounded-lg mx-2 my-1"
          >
            <Search />
          </Button>
        </div>

        {isLoading && <p className="text-center text-lg font-semibold">Loading...</p>} {/* Show loading message */}

        {error && <p className="text-center text-red-500">{error}</p>}
        
        {searchedRecipes.length === 0 && !isLoading && !error ? (
          <div className="text-center text-2xl font-bold text-gray-400">No recipes found</div>
        ) : (
          <div className="grid grid-cols-3 gap-5 h-[88vh] overflow-y-auto">
            {searchedRecipes.map((recipe) => (
              <SingleRecipe key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Browse;
