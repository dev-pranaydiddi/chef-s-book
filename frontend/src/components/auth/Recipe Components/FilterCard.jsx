import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import React from "react";

const filterData = [
  {
    filterType: "Category",
    filterOptions: [
      "Tomato",
      "Soya Sauce",
      "chicken",
      "pork",
      "bacon",
      "Vegetable",
    ],
  },
  ,
  {
    filterType: "Props",
    filterOptions: [
    "High Protein",
      "low calorie",
      "low fat",
      "low sodium"

    ],
  },
  {
    filterType: "Cuisine",
    filterOptions: [
      "American",
      "Chinese",
      "French",
      "Indian",
      "Italian",
      "Japanese",
      "Mexican",
      "Thai",
      "Vietnamese",
    ],
  },
];

function FilterCard() {
  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-xl">Filter recipes</h1>
      <hr className="mt-3" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
        Apply Filters
      </button>
      <RadioGroup>

          {filterData.map((filter) => (
            <div  key={filter.filterType}>
              <h1 className="text-lg font-semibold gap-2">{filter.filterType}</h1>
                {filter.filterOptions.map((option) => {

                  return (
                    <div className="flex items-center mt-1">
                      <RadioGroupItem v  value={option} />
                      <Label className="ml-2">
                        {option}
                      </Label>
                    </div>
                  );
                })}

        </div>
          ))}
        // Apply Filters button
      </RadioGroup>
    </div>
  );
}

export default FilterCard;
