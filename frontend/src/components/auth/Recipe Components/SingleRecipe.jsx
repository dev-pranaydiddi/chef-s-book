import { AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar } from '@radix-ui/react-avatar';
import { Bookmark } from 'lucide-react';
import { setCurrentRecipe } from '@/redux/recipeSlice'; 
import { useDispatch } from 'react-redux';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function SingleRecipe({ recipe }) { // Destructure recipe from props
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Function to dispatch the selected recipe to the store
    const saveRecipe = () => {
        dispatch(setCurrentRecipe(recipe)); // Dispatch the full recipe to the store
    };

    // Function to truncate text to a specific length
    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) return text;
        return text.slice(0, maxLength) + '...';
    };

    return (
        <div className="p-5 flex flex-col justify-between rounded-md shadow-xl border border-gray-100 bg-white">
            <div className="flex items-center justify-between">
                <p>2 days ago</p>
                <Button variant="outline" className="rounded-full" size="icon"><Bookmark /></Button>
            </div>
            <div className="flex items-center gap-2 my-2">
                <Button variant="outline" size="icon-md" className='rounded-full'>
                    <Avatar className='w-5 rounded-full'>
                        <AvatarImage className="rounded-full" src={recipe.userId?.avatarUrl || "https://example.com/default-avatar.jpg"} />
                    </Avatar>
                </Button>
                <div>
                    <h1 className="text-sm text-gray-700 font-medium">{recipe.userId?.name || "Unknown User"}</h1>
                </div>
            </div>

            <div>
                <h1 className="text-lg font-bold my-2">{truncateText(recipe.title, 25)}</h1>
                <p className="text-md text-gray-700">{recipe.desc ? truncateText(recipe.desc, 100) : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.'}</p>
            </div>

            <div className="flex items-center gap-2 mt-2">
                {recipe.protein && <Badge className="text-blue-700 font-bold bg-blue-200" variant="ghost">{recipe.protein} gm protein</Badge>}
                {recipe.fat && <Badge className="text-[#F83002] font-bold bg-[#f546465a]" variant="ghost">{recipe.fat} kcal/g fats</Badge>}
                {recipe.calories && <Badge className="text-[#7209b7] bg-[#7109b75b] font-bold" variant="ghost">Calories {recipe.calories} kcal</Badge>}
            </div>

            <div className='flex items-center justify-center  gap-10 mt-4'>
                <Button 
                    className='hover:bg-[#F83002]  bg-[#f82f02e9] text-white' 
                    onClick={() => {
                        saveRecipe();  // Save the recipe to the store
                        navigate(`/recipes/show/${recipe._id}`); // Navigate to the recipe details page
                    }}
                >
                    Cook Now
                </Button>
                <Button className='hover:bg-[#F83002] bg-[#f82f02e9] text-white'>Add to Book</Button>
            </div>
        </div>
    );
}

export default SingleRecipe;
