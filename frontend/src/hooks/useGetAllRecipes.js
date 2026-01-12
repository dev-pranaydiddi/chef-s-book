import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { appendRecipes, setAllRecipes, setTotalPages } from '@/redux/recipeSlice';
import { ALL_RECIPE_ROUTE_END_POINT } from '../../endPoints.js';

function useGetAllRecipes() {
  const dispatch = useDispatch();
  const { currentPage, totalPages } = useSelector(state => state.recipe); // Get current page and total pages from Redux
  const [isLoading, setIsLoading] = useState(false);  // Track loading state

  // Fetch recipes function
  const fetchRecipes = async (page) => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${ALL_RECIPE_ROUTE_END_POINT}/gets`, {
        params: { page },
        withCredentials: true,
      });

      if (res.data.success) {
        // For the first page, replace the recipes, otherwise append
        if (page === 1) {
          dispatch(setAllRecipes({
            recipes: res.data.recipes,
            totalPages: res.data.totalPages,
            currentPage: page,
          }));
        } else {
          dispatch(appendRecipes({
            recipes: res.data.recipes,
            currentPage: page,
          }));
        }

        dispatch(setTotalPages(res.data.totalPages)); // Set total pages in Redux
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load more recipes
  const loadMoreRecipes = useCallback(() => {
    if (!isLoading && currentPage < totalPages) {
      fetchRecipes(currentPage + 1);  // Fetch the next page
    }
  }, [isLoading, currentPage, totalPages, fetchRecipes]);

  // Fetch the first page of recipes on component mount
  useEffect(() => {
    fetchRecipes(1);  // Fetch the first page on initial load
  }, []);

  return {
    loadMoreRecipes,
    isLoading,
    currentPage,
    totalPages,
  };
}

export default useGetAllRecipes;
