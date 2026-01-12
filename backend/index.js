import cookieParser from "cookie-parser";
import express, { urlencoded } from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./utils/recipedb.js";
import userRouter from "./routes/userRoutes.js";
import recipeRouter from "./routes/recipeRoutes.js";

dotenv.config({});

const app = express();

app.use(express.json());
app.use(urlencoded({extended:true}));
app.use(cookieParser());

const corsOptions = {
    origin:'http://localhost:5173',
    credentials: true
}

app.use(cors(corsOptions));

const PORT = process.env.PORT;

app.get('/api/',(req,res)=>{
    res.send("hello ");
})

app.use('/api/user',userRouter);
app.use('/api/recipe',recipeRouter);

app.listen(8000,()=>{
    connectDB();
    console.log(`Server is Online on port no : 8000`);
})





// import mongoose from "mongoose";
// import { jsonData } from "./data/data2sample.js";
// import {RecipeModel} from "./models/recipeModel.js";

// const db = mongoose.connection;
// let count = 0;
// const seedDB = async () => {
//     jsonData.forEach(async (data) => {
//         const recipe = new RecipeModel(data);
//         await RecipeModel.create({
//             directions: data.directions,
//             fat : data.fat,
//             date:Date.now(),
//             categories: data.categories,
//             calories: data.calories,
//             desc:data.desc,
//             protein: data.protein,
//             rating: data.rating,
//             title: data.title,
//             ingredients: data.ingredients,
//             sodium: data.sodium,
//             userId:"66e47c804a4875a32318e5a5",
//             favouritedUsers:0 
//         });
//         count++;
//         console.log("created : ",count);
//     });
// } 
// // seedDB();
// seedDB()
//   .then(() => {
//     console.log('its done and connection is closed');--
//     db.close();
//   }
//   )