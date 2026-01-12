import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setUserRecipes } from '@/redux/recipeSlice'; // Assuming you have this action

const useGetUserRecipes = (userId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUserRecipes = async () => {
      try {
        const response = await axios.get(`/api/recipes/user/${userId}`);
        dispatch(setUserRecipes(response.data.recipes)); // Load the user's recipes into the store
      } catch (error) {
        console.error("Failed to fetch user recipes:", error);
      }
    };

    if (userId) {
      fetchUserRecipes(); // Fetch user recipes if the userId is available
    }
  }, [userId, dispatch]);
};

export default useGetUserRecipes;
