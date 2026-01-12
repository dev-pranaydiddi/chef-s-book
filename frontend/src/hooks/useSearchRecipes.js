import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { appendSearchedRecipes, setSearchedRecipes } from "@/redux/recipeSlice";
import { ALL_RECIPE_ROUTE_END_POINT, SEARCH_RECIPE_ROUTE_END_POINT } from "../../endPoints.js";

function useSearchRecipes() {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Get searched recipes and pagination info from Redux
  const { searchedRecipes, searchCurrentPage, searchTotalPages } = useSelector(
    (state) => state.recipe
  );

  const fetchSearchedRecipes = useCallback(
    async (query, page) => {
      setIsLoading(true);
      setError(null);
      try {
        console.log(query);
        const res = await axios.post(
          `${ALL_RECIPE_ROUTE_END_POINT}/search`,
          { input: query, page, withCredentials: true }
        );

        if (res.data.success) {
          if (page === 1) {
            dispatch(
              setSearchedRecipes({
                recipes: res.data.recipes,
                searchTotalPages: res.data.totalPages,
                searchCurrentPage: page,
              })
            );
          } else {
            dispatch(
              appendSearchedRecipes({
                recipes: res.data.recipes,
                searchCurrentPage: page,
              })
            );
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [dispatch]
  );

  // Effect to fetch recipes when the search query changes
  useEffect(() => {
    if (searchQuery) {
      fetchSearchedRecipes(searchQuery, 1); // Fetch the first page of results when the query changes
    }
  }, [searchQuery, fetchSearchedRecipes]);

  // Effect to fetch more recipes when scrolled near the bottom
  const loadMoreRecipes = useCallback(() => {
    if (searchCurrentPage < searchTotalPages) {
      fetchSearchedRecipes(searchQuery, searchCurrentPage + 1);
    }
  }, [searchCurrentPage, searchTotalPages, fetchSearchedRecipes, searchQuery]);

  return {
    isLoading,
    error,
    searchedRecipes,
    searchCurrentPage,
    searchTotalPages,
    setSearchQuery,
    loadMoreRecipes,
  };
}

export default useSearchRecipes;
