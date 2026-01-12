import { createSlice } from "@reduxjs/toolkit";

const recipeSlice = createSlice({
    name: "recipe",
    initialState: {
        allRecipes: [],          // Store for all fetched recipes
        totalPages: 0,           // Total number of pages for pagination
        currentPage: 1,          // Current page being fetched
        searchedRecipes: [],    // Store for searched recipes
        searchTotalPages: 0,    // Total number of pages for searched recipes
        searchCurrentPage: 1,   // Current page being fetched for search
        currentRecipe: [],    // Currently selected recipe
        userRecipes:[] // all user recipe
    },
    reducers: {
        // Set new recipes (for the first page or reset)
        setAllRecipes: (state, action) => {
            state.allRecipes = action.payload.recipes;  // Replace recipes for the first page
            state.totalPages = action.payload.totalPages; // Store total number of pages
            state.currentPage = action.payload.currentPage; // Update current page
        },
        // Append more recipes (for lazy loading/pagination)
        appendRecipes: (state, action) => {
            state.allRecipes = [...state.allRecipes, ...action.payload.recipes]; // Append new recipes
            state.currentPage = action.payload.currentPage;  // Update the current page
        },
        // Set searched recipes (for the first page or reset)
        setSearchedRecipes: (state, action) => {
            state.searchedRecipes = action.payload.recipes;  // Replace recipes for the first page
            state.searchTotalPages = action.payload.searchTotalPages; // Store total number of pages for search
            state.searchCurrentPage = action.payload.searchCurrentPage; // Update current page for search
        },
        // Append more searched recipes (for lazy loading/pagination)
        appendSearchedRecipes: (state, action) => {
            state.searchedRecipes = [...state.searchedRecipes, ...action.payload.recipes]; // Append new searched recipes
            state.searchCurrentPage = action.payload.searchCurrentPage;  // Update the current page for search
        },
        // Update total pages for recipes
        setTotalPages: (state, action) => {
            state.totalPages = action.payload; // Update total pages
        },
        // Update total pages for searched recipes
        setSearchTotalPages: (state, action) => {
            state.searchTotalPages = action.payload; // Update total pages for search
        },
        setCurrentRecipe: (state, action) => {
            state.currentRecipe = action.payload; // Set the current recipe
        },
        setUserRecipes: (state,action)=>{
            state.userRecipes = action.payload
        }
        // Add other reducers as needed
    }
});
export const { setAllRecipes, appendRecipes,setUserRecipes, setCurrentRecipe, setTotalPages, setSearchedRecipes, appendSearchedRecipes, setSearchTotalPages } = recipeSlice.actions;
export default recipeSlice.reducer;
