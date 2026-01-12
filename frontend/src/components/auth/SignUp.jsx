import React, { useState } from "react";
import Navbar from "../partial/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { USER_ROUTE_END_POINT } from "../../../endPoints.js";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../redux/authslice.js";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

function SignUp() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    file: ""
  });
  const onChangeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const onChangeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files[0] });
  };
  const { loading } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const onFormSubmitHandler = async (e) => {
    e.preventDefault();
    // console.log(input);
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("email", input.email);
    formData.append("password", input.password);
    if (input.file && input.file.length) formData.append("file", input.file);
    // console.log(formData);
    try {
      dispatch(setLoading(true));
      const res = await axios.post(
        `${USER_ROUTE_END_POINT}/user/register`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      // console.log(res.data);
      if (res.data.success) {
        navigateTo("/login");
        toast.success(res.data.message);
      }else{
        toast.error(res.data.message);
      }
      // console.log(res.data.message); // Assuming the server responds with a success message
      // toast.success(res.data.message,error);
    } catch (error) {
      // console.log(error)
      toast.error(error.response.data.message);
      // console.log(error);
    }finally{
      dispatch(setLoading(false))
    }
  };
  return (
    <div>
      <Navbar/>
      <div className="flex flex-shrink-0 item-center justify-center max-w-7xl  mx-auto">
        <form
          onSubmit={onFormSubmitHandler}
          action=""
          className="w-1/2 rounded-md border border-gray-200 p-4 my-10"
        >
          <div>
            <h1 className="font-bold text-xl mb-5">Sign Up</h1>
          </div>
          <div className="ml-3">
            <div className="my-2 flex flex-col gap-y-3">
              <Label htmlFor="name">Full Name</Label>
              <Input
                type="text"
                value={input.name}
                name="name"
                id="name"
                placeholder="pranay"
                onChange={onChangeEventHandler}
              />
            </div>
            <div className="my-2 flex flex-col gap-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                type="text"
                value={input.email}
                name="email"
                id="email"
                placeholder="pranay@gmail.com"
                onChange={onChangeEventHandler}
              />
            </div>
            <div className="my-2 flex flex-col gap-y-3">
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                id="password"
                placeholder="pranay@123"
                onChange={onChangeEventHandler}
              />
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center ml-3 gap-5">
                <Label htmlFor="file" className="text-nowrap">Profile picture</Label>
                <Input 
                  accept="image/*"
                  type="file"
                  multiple
                  name='file'
                  className="cursor-pointer "
                  onChange={onChangeFileHandler}
                />
              </div>
            </div>
          </div>
          <div>
            {loading ? (
              <Button className="w-full my-3">
                <Loader2 className="mr-2 animate-spin h-4 w-4" /> Please wait
              </Button>
            ) : (
              <div>
                <Button
                  className="w-full my-3 bg-[#9e1d1df2] hover:bg-[#991c1c] text-white"
                  type="submit"
                >
                  Sign up
                </Button>
              </div>
            )}
          </div>
          <div>
            <h4>
              Already have an account?{" "}
              <span>
                <Link to={"/login"}>login</Link>
              </span>{" "}
              here
            </h4>{" "}
          </div>
        </form>
      </div>
    </div>
  );
}

export { SignUp };
