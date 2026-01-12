import mongoose from "mongoose";

const Schema = mongoose.Schema; 

export const RecipeSchema = new Schema({
  directions: {
    type: [String],  // Array of directions
    required: true
  },
  fat: {
    type: Number,  // Fat content in grams
    default:null
  },
  date: {
    type: Date,  // Date the recipe was created or modified
    required: true
  },
  categories: {
    type: [String],  // Array of categories
    required: true
  },
  calories: {
    type: Number,  // Calories per serving
    default:null
  },
  desc: {
    type: String,  // Description (can be null)
    default: null
  },
  protein: {
    type: Number,  // Protein content in grams
    default:null
  },
  rating: {
    type: Number,  // Recipe rating
  },
  title: {
    type: String,  // Recipe title

  },
  ingredients: {
    type: [String],  // List of ingredients
    required: true
  },
  sodium: {
    type: Number,  // Sodium content in mg
  },
  userId :{
    type: mongoose.Schema.Types.ObjectId,
    ref:'User'
  },
  favouritedUsers:{
    type:Number,
    ref:'User'
  }
},
{ timestamps: true }
);

export const RecipeModel = mongoose.model('Recipe', RecipeSchema);
