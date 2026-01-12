import React, { useState } from "react";
import Navbar from "../partial/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { USER_ROUTE_END_POINT } from "../../../endPoints.js";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../../redux/authslice";
import { Loader2 } from "lucide-react";

function Login() {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const onChangeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
    // console.log(input)
  };
  const { loading } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const onFormSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_ROUTE_END_POINT}/user/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigateTo("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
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
            <h1 className="font-bold text-xl mb-5">Login</h1>
          </div>
          <div className="ml-3">
            <div className="my-2 flex flex-col gap-y-2">
              <Label>Email</Label>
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
              <Label>Password</Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                id="password"
                placeholder="pranay@123"
                onChange={onChangeEventHandler}
              />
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
                  Login
                </Button>
              </div>
            )}
          </div>

          <div>
            <h4>
              Don't have and account?{" "}
              <span>
                <Link
                  className="text-base text-blue-700 hover:underline underline-offset-3"
                  to="/signup"
                >
                  Sign Up
                </Link>
              </span>
            </h4>
          </div>
        </form>
      </div>
    </div>
  );
}

export { Login };
