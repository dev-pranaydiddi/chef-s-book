import Navbar from "./components/partial/Navbar";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { Login, Home, SignUp } from "./components/auth";
import { Layout } from "./Layout";
import Recipes from "./components/auth/Recipe Components/Recipes";
import Browse from "./components/auth/HomeComponents/Browse";
import Profile from "./components/auth/ProfileComponents/Profile";
import ShowRecipe from "./components/auth/Recipe Components/ShowRecipe";

const appRouter = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/show/:id" element={<ShowRecipe />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
