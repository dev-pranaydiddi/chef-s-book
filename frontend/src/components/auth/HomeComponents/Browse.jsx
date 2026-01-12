import Navbar from '@/components/partial/Navbar';
import React, { useState, useRef, useEffect } from 'react';
import SingleRecipe from '../Recipe Components/SingleRecipe';
import { Button } from '@/components/ui/button';
import useSearchRecipes from '@/hooks/useSearchRecipes';
import { Search } from 'lucide-react';

const Browse = () => {
  const {
    isLoading,
    error,
    searchedRecipes,
    searchCurrentPage,
    searchTotalPages,
    setSearchQuery,
    fetchMoreSearchedRecipes,
  } = useSearchRecipes();
  
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);
  
  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Trigger search when search term changes
  useEffect(() => {
    if (searchTerm) {
      setSearchQuery(searchTerm);
    }
  }, [searchTerm, setSearchQuery]);

  // Handle scroll for loading more recipes
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      
      if (scrollTop + clientHeight >= scrollHeight - 50 && !isLoading && searchCurrentPage < searchTotalPages) {
        fetchMoreSearchedRecipes(); // Load more recipes when scrolling near the bottom
      }
    };

    const container = containerRef.current;
    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [isLoading, searchCurrentPage, searchTotalPages, fetchMoreSearchedRecipes]);

  return (
    <div>
      <Navbar />
      <div className='flex justify-center my-4'>
        <input
          type="text"
          placeholder="Search Recipes"
          value={searchTerm}
          onChange={handleSearchChange}
          className="border-2 px-5 border-gray-300 text-md text-gray-800 rounded-lg p-2 w-1/2"
        />
        <Button
          onClick={() => setSearchQuery(searchTerm)}
          className="bg-[#b00000] hover:bg-[#ce0000] text-white px-4 py-2 rounded-lg mx-2 my-1"
        >
          <Search />
        </Button>
      </div>
      <div>
        <h1 className="text-xl font-semibold mx-auto pl-5 my-3 max-w-7xl mt-10">
          Search results ({searchedRecipes.length})
        </h1>
      </div>
      
      {/* Recipe List */}
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl h-[88vh] overflow-y-scroll"
      >
        <div className="grid grid-cols-3 gap-3">
          {searchedRecipes.length > 0 ? (
            searchedRecipes.map((recipe) => (
              <SingleRecipe key={recipe._id} recipe={recipe} />
            ))
          ) : (
            <p>No recipes available.</p>
          )}
        </div>
        {isLoading && <p className="text-center">Loading more recipes...</p>}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center my-4">
        <Button
          onClick={fetchMoreSearchedRecipes}
          disabled={isLoading || searchCurrentPage === searchTotalPages}
          className="bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 px-4 py-2"
        >
          {isLoading ? 'Loading...' : 'Load More Recipes'}
        </Button>
      </div>
    </div>
  );
};

export default Browse;
