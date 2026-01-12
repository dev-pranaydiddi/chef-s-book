import Navbar from "@/components/partial/Navbar";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, Pen } from "lucide-react";
import React, { useState } from "react";
import SingleRecipe from "../Recipe Components/SingleRecipe";
import { useSelector } from "react-redux";


function Profile() {
    const {user} = useSelector((state)=>state.auth);
    const [open , setOpen] = useState(false);
    let recipes;
    if(user.recipes.length === 0){
        recipes = null
    }else{
         recipes = user.recipes
    }
    console.log(recipes)
    const [input,setInput]=useState({
        name:user?.name,
        email:user?.email,
    })
    
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8 ">
        <div className="flex justify-between">
          <div className="flex items-center gap-5">
            <Avatar className="h-24 w-24">
              <AvatarImage
                src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"
                alt="profile"
              />
            </Avatar>
            <div>
              <h1 className="font-medium text-xl">{input.name}</h1>
              <p className="font-medium text-md text-gray-600">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Voluptatem debitis architecto delectus, voluptate harum aperiam
                nihil officia alias optio fugiat laboriosam adipisci distinctio
                vitae repellendus fuga nemo aspernatur quibusdam officiis.
              </p>
            </div>
          </div>
            <Button className="text-right w-14" variant="outline">
              <Pen />
            </Button>
        </div>
        <div >
            <div className="flex items-center gap-3 my-2    ">
            <Mail/>
            <span>{input.email}</span>
            </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto bg-white border p-3">
        <div>
            <h1 className="text-xl font-semibold">My Recipes</h1>
        </div>
        <div>
            {
                recipes == [] ? (
                    <div>
                        <h1>Want to share Recipe? <span><a href="">
                            Add a Recipe
                            </a>
                            </span></h1>
                    </div>
                ) :(
                    <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
                      <div className="grid grid-cols-3 gap-4">
                      {recipes.map((recipe, index) => (
                          <SingleRecipe recipe={recipe}  key={recipe._id} />
                        ))}
                        </div>
                    </div>
                )
            }
        </div>
      </div>
    </div>
  );
}

export default Profile;
