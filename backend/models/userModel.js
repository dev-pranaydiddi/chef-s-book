import mongoose from "mongoose";

const Schema = mongoose.Schema;;

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    recipes: [{
        type: mongoose.Types.ObjectId,
        ref: "Recipe",
    }],
    
    profile:{
        image:{type:String,
        default:""},
        bio:{type:String,
        default:""},
        favouriteRecipes: {
            type: [mongoose.Types.ObjectId],
            ref: "Recipe",
        },
    }
}
,{ timestamps: true });

export const UserModel = mongoose.model('User', userSchema);
