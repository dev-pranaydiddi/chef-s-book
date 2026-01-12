import React from "react";
import LatestRecipesCard from "./LatestRecipesCard";

const latestRecipes = [1, 2, 3, 4, 5, 6, 7, 8,9];

function LatestRecipes() {
  return (
    <div className="max-w-7xl mx-auto my-20">
      <h1 className="text-2xl font-bold tracking-tight text-orange-900 sm:text-3xl">
        Latest Recipes added
      </h1>
      {/* <div className="grid grid-cols-3 gap-5 my-6  "> */}
      <div className="flex flex-row flex-wrap mx-10 justify-center items-center scro gap-5 ">
        {latestRecipes.slice(0,10).map((item, index) => (
          <LatestRecipesCard />
        ))}
      </div>
    </div>
  );
}

export default LatestRecipes;
