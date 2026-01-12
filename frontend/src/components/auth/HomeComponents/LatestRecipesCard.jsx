import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import React from "react";

function LatestRecipesCard() {
  return (
    <div className="shadow-xl h-40 max-w-sm flex flex-col justify-center px-4 py-3 rounded-xl bg-white shadow-red-200  border border-gray-100">
      <div className="flex gap-2">
      <Button  variant="outline" size="icon-md" className='rounded-full'>
            <Avatar className=' w-6 h-6 rounded-full' >
                <AvatarImage className="rounded-full" src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"/>
            </Avatar>
        </Button>
        <h3 className="font-medium text-red-600 text-sm">Author</h3>
      </div>
      <div>
        <h1 className="font-medium ">Recipe Title</h1>
        <p className="text-sm text-gray-600" >Recipe Description : Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum, blanditiis.</p>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <Badge className="text-blue-700 font-bold bg-blue-200" variant="ghost">20 gm protein</Badge>
        <Badge className="text-[#F83002] font-bold bg-[#f546465a]" variant="ghost">30 fat</Badge>
        <Badge className="text-[#7209b7] bg-[#7109b75b] font-bold" variant="ghost">450 kcal</Badge>
      </div>
    </div>
  );
}

export default LatestRecipesCard;
