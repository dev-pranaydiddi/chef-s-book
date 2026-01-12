import Navbar from '@/components/partial/Navbar';
import React, { useEffect, useRef, useState } from 'react';
import SingleRecipe from './SingleRecipe';
import useGetAllRecipes from '@/hooks/useGetAllRecipes';
import { useSelector } from 'react-redux';

const Recipes = () => {
  const { loadMoreRecipes, isLoading, currentPage, totalPages } = useGetAllRecipes();
  const allRecipes = useSelector(state => state.recipe.allRecipes); // Get recipes from Redux
  const containerRef = useRef(null); // Ref for the scrollable container

  // Scroll event listener setup for the scrollable container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;

      if (scrollTop + clientHeight >= scrollHeight - 50 && !isLoading && currentPage < totalPages) {
        // Load more when user scrolls near the bottom of the scrollable container
        loadMoreRecipes();
      }
    };

    const container = containerRef.current;
    container.addEventListener('scroll', handleScroll);
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [isLoading, currentPage, totalPages, loadMoreRecipes]);

  return (
    <div>
      <Navbar />
      <div>
        <h1 className="text-3xl font-bold text-center my-5">All Recipes</h1>
      </div>
      {/* Recipe List */}
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl h-[88vh] overflow-y-scroll"
      >
        <div className="grid grid-cols-3 gap-3">
          {allRecipes.length > 0 ? (
            allRecipes.map((recipe) => (
              <SingleRecipe key={recipe._id} recipe={recipe} />
            ))
          ) : (
            <p>No recipes available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recipes;
