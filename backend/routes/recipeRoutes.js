import express from "express"
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {addRecipe, userRecipes, getRecipe, deleteRecipe, favoriteRecipe, removeFavoriteRecipe, updateRecipes, getAllRecipes, searchRecipes} from "../controllers/recipeContoller.js";

const router = express.Router();

router.route("/add").post(isAuthenticated,addRecipe);
router.route("/get/:id").get(isAuthenticated, getRecipe);
router.route("/gets").get(isAuthenticated, getAllRecipes);
router.route("/search").post(searchRecipes);
router.route("/user/recipes").get(isAuthenticated,userRecipes);
router.route("/delete/:id").get(isAuthenticated, deleteRecipe);
router.route("/fav/:id").get(isAuthenticated, favoriteRecipe);
router.route("/remfav/:id").get(isAuthenticated, removeFavoriteRecipe);
router.route("/update/:id").post(isAuthenticated, updateRecipes);

export default router;