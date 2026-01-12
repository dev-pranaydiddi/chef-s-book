import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import UpdateRecipeDialog from "./UpdateRecipeDialog";
import Navbar from "@/components/partial/Navbar";


function ShowRecipe() {
    const [open ,setOpen] = useState(false);
    // const user = "hi"
    const {currentRecipe} = useSelector(state=>state.recipe)
    const {user} = useSelector(state=>state.auth)
    const recipe = currentRecipe
    const length = recipe.length;
    const ingredients=recipe.ingredients
    const directions=recipe.directions
  return (
    <div>

    <Navbar/>
    <div className="max-w-7xl mx-auto my-10 shadow-2xl shadow-red-400 py-3 px-10 rounded-lg bg-red-100">
        <div className="flex justify-between items-center">

        <div className="flex items-center  my-5 gap-4">
            <Avatar className="h-8 w-8">
                <AvatarImage className="rounded-full" src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"/>
            </Avatar>
 
            <h1 className="font-medium text-sm text-gray-700" >~{recipe.userId.name}</h1>
        </div>
        <div>

      {
        ((user._id==recipe.userId._id))?(
          <div className="flex gap-5 justify-end">
            <Button className='hover:bg-[#F83002] bg-[#f82f02e9] px-6 text-white' onClick={()=>setOpen(true)}>Edit </Button> 
            <Button className='hover:bg-[#808080e5] bg-[#7d7d7dcc] text-white'>Delete</Button> 
        </div>):(<div>
            <Button className='hover:bg-[#F83002] bg-[#f82f02e9] text-white'>Add to Book</Button> 
        </div>)
        }
        <UpdateRecipeDialog open={open} setOpen={setOpen} />
        </div>
        </div>
        <div>
            <h3>Rating : {recipe.rating} </h3>
        </div>
        <div>
      <h1 className="font-bold text-2xl">{recipe.title}</h1>
      <p className="text-md my-1 text-gray-700">{recipe.desc ? recipe.desc : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.'}</p>
        </div>
        <div className="flex items-center gap-2 mt-2">
                {recipe.protein && <Badge className="text-blue-700 font-bold bg-blue-200" variant="ghost">{recipe.protein} gm protein</Badge>}
                {recipe.fat && <Badge className="text-[#F83002] font-bold bg-[#f546465a]" variant="ghost">{recipe.fat} kcal/g fats</Badge>}
                {recipe.calories && <Badge className="text-[#7209b7] bg-[#7109b75b] font-bold" variant="ghost">Calories {recipe.calories} kcal</Badge>}
            </div>
      
      <div className="flex flex-col shadow-xl bg-[#e950503e] my-5 py-2 px-5 rounded-lg">
        <h1 className="text-lg font-bold">Ingredients :</h1>
        <div className="mx-5 mt-3">
            <ul className="flex flex-wrap gap-4">
            {
              ingredients.map((ingredient,index)=>(
                <li className="font-medium text-md text-gray-700">
                        <Badge className="text-[#831983] shadow-[#83198362] shadow-lg h-6  font-semibold text-sm border-none bg-[#ff2cff62]" variant="ghost">{ingredient}</Badge>
                    </li>
            )
            
          )
        }
    </ul>
      </div>
      <div className="my-4 bg-red-200 rounded-lg px-5 py-3">
      <h1 className="text-lg font-bold">Directons:</h1>
        <div className="mx-5">
            <ul className="flex flex-col flex-wrap gap-3">
            {
              directions.map((direction,index)=>(
                <li className="font-medium text-md text-gray-700">
                    {directions.length-1 !== index?(
                      <p>{index+1}.{direction},</p>
                    ):(<p>{index+1}.{direction}.</p>)}
                    </li>
            )
            
          )
    }
    </ul>
      </div>
        
      </div>
      </div>
      
    </div>
          </div>
  );
}

export default ShowRecipe;
