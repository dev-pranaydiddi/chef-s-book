import mongoose from 'mongoose';
import { RecipeSchema } from '../models/recipeModel.js';
import { RecipeModel } from '../models/recipeModel.js';
import connectDB from '../utils/recipedb.js';
import dotenv from 'dotenv';
RecipeSchema.index({ title: "text", description: "text", ingredients: "text", directions: "text" });

dotenv.config()

// Process the search query and return formatted query
const processSearchQuery = (searchQuery) => {
  const keywords = searchQuery.trim().split(/\s+/);
  return keywords.join(" ");
};

// Search function with filtering and sorting by rating
const searchRecipes = async (searchQuery, filters = {}) => {
  try {
    searchQuery = searchQuery.trim();
    
    let query = { $text: { $search: searchQuery } };

    if (filters.highProtein) query.protein = { $gte: 30 };
    if (filters.lowFat) query.fat = { $lte: 10 };
    if (filters.lowSodium) query.sodium = { $lte: 500 };
    if (filters.lowCalories) query.calories = { $lte: 400 };

    const results = await RecipeModel.find(query)
      .sort({ score: { $meta: "textScore" }, rating: -1 })
      .limit(50);

    return results;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

// Example Usage
const main = async () => {
  const searchQuery = "chicken soup recipe";
  const filters = {
    highProtein: searchQuery.includes("protein rich") || searchQuery.includes("high protein"),
    lowFat: searchQuery.includes("low fat"),
    lowSodium: searchQuery.includes("low sodium"),
    lowCalories: searchQuery.includes("low calories"),
  };

  const processedQuery = processSearchQuery(searchQuery);
  const recipes = await searchRecipes(processedQuery, filters);

  console.log(recipes); // Output top 50 recipes based on relevance and filters
};

// Run the example (ensure MongoDB connection)
connectDB(process.env.MONGO_URI);
