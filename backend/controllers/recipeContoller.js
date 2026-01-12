import { RecipeModel } from "../models/recipeModel.js";
import { UserModel } from "../models/userModel.js";
export const addRecipe = async (req, res) => {
  try {
    const userId = req.id;
    const {
      title,
      desc,
      directions,
      ingredients,
      categories,
      calories,
      protein,
      fat,
      rating,
      sodium,
    } = req.body;
    if (
      !title ||
      !desc ||
      !directions ||
      !ingredients ||
      !categories ||
      !calories ||
      !protein ||
      !fat ||
      !rating ||
      !sodium
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // check if recipe exists
    const existingRecipe = await RecipeModel.findOne({ title });
    if (existingRecipe) {
      return res.status(400).json({ message: "Recipe already exists" });
    }
    // check if user exists
    const newRecipe = await RecipeModel.create({
      title,
      desc,
      directions,
      ingredients,
      categories,
      calories: Number(calories),
      protein: Number(protein),
      sodium: Number(sodium),
      fat: Number(fat),
      rating: Number(rating),
      date: Date.now(),
      userId,
    });
    const prevRecipe = await RecipeModel.findOne({ title });
    const user = await UserModel.findById(userId);
    user.recipes.push(prevRecipe._id);
    await user.save();

    res.status(201).json({
    prevRecipe,
      message: "Recipe added successfully",
      success: true,
    });
  } catch (error) {
    res.status(409).json({ message: error.message, success: false });
  }
};

export const searchRecipes = async (req, res) => {
  try {
    // Extract pagination parameters from query or set default values
    const { page = 1, limit = 15 } = req.query;

    // Parse page and limit as integers
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);

    // Calculate the number of recipes to skip for the current page
    const skip = (pageNumber - 1) * limitNumber;

    function removeStopWords(words) {
      const stopWords = [
        "the",
        "and",
        "foods",
        "food",
        "recipe",
        "recipes",
        "is",
        "in",
        "of",
        "a",
        "with"
      ];
      return words.filter((word) => !stopWords.includes(word.toLowerCase()));
    }

    // Function to generate N-grams (e.g., bigrams, trigrams, etc.) for any length
    function generateNgrams(words, n) {
      let ngrams = [];
      for (let i = 0; i <= words.length - n; i++) {
        ngrams.push(words.slice(i, i + n).join(" "));
      }
      return ngrams;
    }

    // Main function to dynamically extract ordered combinations based on input length
    function extractOrderedCombinations(input) {
      let inputString = input.split(/\s+/).join(" ").trim();
      const words = inputString.split(" ");
      const keywords = removeStopWords(words);

      // Result to store all ordered combinations
      let orderedCombinations = [];

      // Generate n-grams from bigrams (n=2) to n-grams of full input length
      if (keywords.length < 2) {
        orderedCombinations = keywords;
      } else {
        for (let n = 2; n <= keywords.length; n++) {
          orderedCombinations = orderedCombinations.concat(
            generateNgrams(keywords, n)
          );
        }
      }

      return orderedCombinations.reverse();
    }

    // Input string (dynamic input can change)
    const userInput = req.body.input || "";
    console.log(userInput);

    // Initialize query object
    let query = {};

    if (userInput !== "") {
      // Extract ordered combinations (n-grams)
      let orderedCombinations = extractOrderedCombinations(userInput);

      query = {
        $or: orderedCombinations.map((combination) => {
          let cleanedInput = combination.split(/\s+/).join(" ").trim();
          if (cleanedInput.includes('protein rich') || cleanedInput.includes('rich protein') || cleanedInput.includes('high protein')) {
            return { protein: { $gte: 20 } }; // Example threshold for high protein
          } else if (cleanedInput.includes('low fat') || cleanedInput.includes('less fat') || cleanedInput.includes('fat less')) {
            return { fat: { $lte: 10 } };  // Example threshold for low fat
          } else if (cleanedInput.includes('low sodium')) {
            return { sodium: { $lte: 500 } }; // Example threshold for low sodium
          } else if (cleanedInput.includes('low calorie')) {
            return { calories: { $lte: 300 } }; // Example threshold for low calories
          }
          return {
            $or: [
              { title: { $regex: combination, $options: "i" } },
              { ingredients: { $regex: combination, $options: "i" } },
              { categories: { $regex: combination, $options: "i" } }
            ]
          };
        })
      };
    }

    // Fetch total recipe count
    const totalRecipes = await RecipeModel.countDocuments(query);

    // Fetched paginated recipes
    const recipes = await RecipeModel.find(query)
      .populate({ path: "userId", model: "User" })
      .skip(skip)
      .limit(limitNumber).sort({createdAt:-1});

    if (!recipes.length) {
      return res.status(404).json({ message: "No recipes found" });
    }

    //                       Return paginated recipes along with total count and success flag
    return res.status(200).json({
      message: "Recipes fetched successfully",
      recipes,
      success: true,
      totalPages: Math.ceil(totalRecipes / limitNumber),  //   Total pages calculation
      currentPage: pageNumber,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const userRecipes = async (req, res) => {
  try {
    const userId = req.id;
    const recipes = await RecipeModel.find({ userId });
    if (!recipes) {
      return res.status(404).json({ message: "No recipes found" });
    }
    return res.status(200).json({
      message: "Recipes fetched successfully",
      recipes,
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecipe = async (req, res) => {
  try {
    const {id}  = req.params;
    const recipe = await RecipeModel.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    return res.status(200).json({
      message: "Recipe fetched successfully",
      recipe,
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getAllRecipes = async (req, res) => {
  try {
    // Get pagination parameters from query or set default values
    const { page = 1, limit = 50 } = req.query;

    // Parse page and limit as integers
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);

    // Calculate the number of recipes to skip for the current page
    const skip = (pageNumber - 1) * limitNumber;

    // Fetch total recipe count
    const totalRecipes = await RecipeModel.countDocuments();

    // Fetch paginated recipes
    const recipes = await RecipeModel.find().populate({path:"userId"}).skip(skip).limit(limitNumber);

    // Check if there are recipes
    if (!recipes.length) {
      return res.status(404).json({ message: "No recipes found" });
    }

    // Return paginated recipes along with total count and success flag
    return res.status(200).json({
      message: "Recipes fetched successfully",
      recipes,
      success: true,
      totalPages: Math.ceil(totalRecipes / limitNumber),  // Total pages calculation
      currentPage: pageNumber,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await RecipeModel.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    const user = req.id;
    if(recipe.userId != user){
        return res.status(401).json({ message: "You are not authorized to delete this recipe" });
    }
    const chef = await UserModel.findById(user);
    chef.recipes = chef.recipes.filter((recipeId) => recipeId != id);
    await RecipeModel.findByIdAndDelete(id);
    return res.status(200).json({
      message: "Recipe deleted successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const favoriteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await RecipeModel.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    const user = req.id;
    // console.log(user,id);
    const chef = await UserModel.findById(user);
    if (chef.favouriteRecipes.includes(id)) {
      return res.status(400).json({ message: "Recipe already in favourites" });
    }
    chef.favouriteRecipes.push(id);
    recipe.favouritedUsers +=1;
    await chef.save();
    await recipe.save();
    const savedRecipe = await RecipeModel.findById(id);
    const savedUser = await UserModel.findById(user).populate({path:'favouriteRecipes'});
    return res.status(200).json({
      savedRecipe,savedUser,
      message: "Recipe added to favourites",
      success: true,
    });
  } catch (error) {
   console.log(error);
  }
};

export const removeFavoriteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await RecipeModel.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    const user = req.id;
    const chef = await UserModel.findById(user);
    if(!chef.favouriteRecipes){
        return res.status(400).json({ message: "No Favorite Recipes found"});
    }
    if (!chef.favouriteRecipes.includes(id)) {
      return res.status(400).json({ message: "Recipe not in favourites" });
    }
    chef.favouriteRecipes = chef.favouriteRecipes.filter((recipeId) => recipeId != id);
    recipe.favouritedUsers -=1;
    await chef.save();
    await recipe.save();
    const savedRecipe = await RecipeModel.findById(id);
    const savedUser = await UserModel.findById(user).populate({path:'favouriteRecipes'});
    return res.status(200).json({
      savedRecipe,savedUser,
      message: "Recipe removed from favourites",
      success: true,
    });
  } catch (error) {
   console.log(error);
  }
};

export const updateRecipes = async(req,res) => {
  try {
    const {id} = req.params;
    const {title, ingredients, directions, categories} = req.body;
    const recipe = await RecipeModel.findById(id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    const user = req.id;
    if(recipe.userId != user){
        return res.status(401).json({ message: "You are not authorized to update this recipe" });
    }
    if(title){
        recipe.title = title;
    }
    if(ingredients){
        recipe.ingredients = ingredients;
    }
    if(directions){
        recipe.directions = directions;
    }
    if(categories){
        recipe.categories = categories;
    }
    await recipe.save();
    const updatedRecipe = await RecipeModel.findById(id);
    return res.status(200).json({
      updatedRecipe,
      message: "Recipe updated successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};