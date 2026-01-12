import { AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar } from '@radix-ui/react-avatar'
import { Bookmark } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
function SearchedRecipe(recipe) {
    console.log(recipe)
    const recipeId = "kanvvbaevnaev";
    const navigate = useNavigate();
    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) return text;
        return text.slice(0, maxLength) + '...';
      };
  return (
    <div className="p-5 flex flex-col justify-between rounded-md shadow-xl border border-gray-100 bg-white">
        <div className="flex items-center justify-between">
            <p>2 days ago</p>
        <Button variant="outline" className="rounded-full"size="icon"  ><Bookmark></Bookmark></Button>
        </div>
        <div className="flex item-center gap-2 my-2">

        <Button  variant="outline" size="icon-md" className='rounded-full'>
            <Avatar className='w-5 rounded-full' >
                <AvatarImage className="rounded-full" src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"/>
            </Avatar>
        </Button>
        <div>
            <h1 className="text-sm text-gray-700 font-medium " >{recipe.recipe.userId.name}</h1>
        </div>
        </div>
        


        <div >
            <h1 className="text-lg font-bold my-2 ">{truncateText(recipe.recipe.title, 25)}</h1>
            {recipe.recipe.desc !== null ?(<p className="text-md  text-gray-700">{truncateText(recipe.recipe.desc, 100)}</p>):(<p className="text-md text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>)}
            <p className="text-md text-gray-700"></p>
        </div>
        <div className="flex items-center gap-2 mt-2">
            {recipe.recipe.protein!== null?(
        <Badge className="text-blue-700 font-bold bg-blue-200" variant="ghost">{recipe.recipe.protein} gm protein</Badge>
            ):(null)}
            {recipe.recipe.fat!== null?(
        <Badge className="text-[#F83002] font-bold bg-[#f546465a]" variant="ghost">{recipe.recipe.fat} kcal/g fats</Badge>
            ):(null)}
            {recipe.recipe.calories!== null?(
        <Badge className="text-[#7209b7] bg-[#7109b75b] font-bold" variant="ghost">calories {recipe.recipe.calories}  kcal</Badge>
            ):(null)}
        
        
      </div>
      <div className='flex items-center justify-center gap-10 mt-4'>
        <Button className='hover:bg-[#F83002] bg-[#f82f02e9] text-white' onClick={()=>navigate(`/recipes/show/${recipeId}`)}>Cook Now</Button>
        <Button className='hover:bg-[#F83002] bg-[#f82f02e9] text-white' >Add to Book</Button>
      </div>

        
    </div>
  )
}

export default SearchedRecipe