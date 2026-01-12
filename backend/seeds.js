import mongoose from "mongoose";
import connectDB from "./utils/recipedb.js";
import { jsonData } from "./data/data2sample.js";
import {RecipeModel} from "./models/recipeModel.js";
connectDB();

const db = mongoose.connection;
const seedDB = async () => {
    jsonData.forEach(async (data) => {
        const recipe = new RecipeModel(data);
        await RecipeModel.create({
            directions: data.directions,
            fat : data.fat,
            date:Date.now(),
            categories: data.categories,
            calories: data.calories,
            desc:data.desc,
            protein: data.protein,
            rating: data.rating,
            title: data.title,
            ingredients: data.ingredients,
            sodium: data.sodium

        })
    });
}
// seedDB();
seedDB()
  .then(() => {
    console.log('its done and connection is closed');
    db.close();
  }
  )