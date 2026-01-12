import React from "react";
// import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import axios from "axios";
import useGetUserRecipes from "@/hooks/useGetUserRecipes";
import { USER_LOGOUT_ROUTE_END_POINT } from "../../../endPoints.js";
function Navbar() {
    const {user}=useSelector(store=>store.auth);
    const userLogout = async()=>{
      try {
        const response = await axios.get(USER_LOGOUT_ROUTE_END_POINT);
        console.log(response);
        if(response.status===200){
          toast.success("Logged out successfully");
          window.location.reload();
        }
      } catch (error) {
        console.log(error);
      }
    }
    const saveUserRecipes = async()=>{
      await useGetUserRecipes(user._id);
    }
  return (
    <div className="bg-white ">
      <div className="flex items-center mx-auto max-w-7xl h-16 justify-between">
        <div>
          <h1 className="text-2xl font-bold  ml-10 text-slate-800 font-sans"><Link to={"/"}>
            Chef's<span className="text-[#9c0000]">Book</span>
          </Link>
            
          </h1>
        </div>
        <div className="flex items-center mr-10 gap-12">
          <ul className="flex items-center font-medium gap-5">
            <li><Link to={'/'} className="hover:text-[#9c0000] hover:bg-[#9c000041] px-3 py-1 rounded-full" >Home</Link></li>
            <li><Link to={'/recipes'} className="hover:text-[#9c0000] hover:bg-[#9c000041] px-3 py-1 rounded-full" >Recipes</Link></li>
            <li><Link to={user?'/browse':'/login'} className="hover:text-[#9c0000] hover:bg-[#9c000041] px-3 py-1 rounded-full" onClick={()=>{!user?(toast.error("Please Login to Search Recipes")):null}} >Browse Recipe</Link></li>
          </ul>
          {
            !user?(
                <div className="flex items-center gap-2">
                  <Link to={"/login"}>
                    <Button variant="outline" className="hover:bg-[#f8727281] bg-[#f872726b]" >Login</Button>
                  </Link>
                  <Link to={"/signup"}>
                    <Button className="hover:bg-[#991c1c] bg-[#9e1d1df2]">Sign up</Button>
                  </Link>
                </div>
            ):(<div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Avatar className="cursor-pointer">
                      <AvatarImage
                        src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"
                        alt="@shadcn"
                      />
                    </Avatar>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="flex gap-4 space-y-2">
                      <Avatar className="cursor-pointer">
                        <AvatarImage
                          src="https://imgs.search.brave.com/rKebpLpDR83A4GqygthjTEaBZomjlkKjFp7dsFJo-go/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpQN1ROelFf/ZWV6MnFsbEptOXcy/ODlBLmpwZWc"
                          alt=""
                        />
                      </Avatar> 
                      <div>
                        <h4 className="font-medium ">{user.name}</h4>
                        <p className="text-muted-foreground text-sm">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ducimus, molestias deleniti aperiam quia aspernatur laborum.</p>
                      </div>
                    </div>
                    <div className="flex flex-col my-2">
                      <div className="flex w-fit items-center gap-2 cursor-pointer">
                        <User2/>
                        <Button variant="link" className=""><Link to={'/profile'} onClick={(e)=>{saveUserRecipes}}>View Profile</Link></Button>
                      </div>
                      <div className="flex w-fit items-center gap-2 cursor-pointer">
                        <LogOut/>   
                        <Button variant="link" className=""><Link to={'/'} onClick={(e)=>{userLogout}}>Logout</Link></Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>)
          }
          
        </div>
      </div>
    </div>
  );
}

export default Navbar;
