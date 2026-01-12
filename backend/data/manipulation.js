function getCategoryFromInput(input) {
    // Convert input to lowercase and trim spaces
    const cleanedInput = input.toLowerCase().trim();

    // Define possible keywords or categories, including variations
    const keywordPatterns = {
        "bake": ["baked", "bake"],
        "Desserts":["icecream","fudge"],
        "Lentils":["lentil" ,"protein"],
        "chicken": ["chicken"],
        "pork": ["pork"],
        "fish": ["fish", "seafood"],
        "vegetarian": ["vegetarian"],
        "dessert": ["dessert", "sweets"],
        "low fat": ["low fat", "healthy"],
        "quick & easy": ["quick", "easy", "fast"],
        "beef": ["beef"],
        "vegan": ["vegan"],
        "gluten free": ["gluten free"],
        "spicy": ["spicy"],
        "breakfast": ["breakfast"],
        "soup": ["soup", "broth"],
        "steamed": ["steamed"],
        "grilled": ["grilled"],
        "holiday": ["holiday", "festive"],
        "comfort food": ["comfort", "hearty"],
        "winter": ["winter", "cold"],
        "spring": ["spring"],
        "summer": ["summer", "warm"],
        "fall": ["fall", "autumn"],
        "snack": ["snack"],
        "appetizer": ["appetizer", "starter"],
        "salad": ["salad"],
        "beverage": ["beverage", "drink"],
        "bbq": ["bbq", "barbecue"],
        "stir fry": ["stir fry"],
        "one pot meal": ["one pot", "single pot"],
        "low carb": ["low carb", "keto"],
        "finger food": ["finger food"],
        "gourmet": ["gourmet", "fancy"],
        "dinner": ["dinner", "evening meal"],
        "lunch": ["lunch", "midday meal"],
     
    };

    // Initialize an empty array to collect matched categories
    let matchedCategories = [];

    // Iterate through each category and check for matching keywords in the input
    for (const category in keywordPatterns) {
        const patterns = keywordPatterns[category];
        for (const pattern of patterns) {
            if (cleanedInput.includes(pattern)) {
                matchedCategories.push(category);
                break; // If a match is found for a category, stop checking further patterns for that category
            }
        }
    }

    // If no exact matches found, return a message or fallback to input
    if (matchedCategories.length === 0) {
        return capitalizeEachWord(cleanedInput); // Fallback to cleaned input if no matches
    }

    // Return the matched categories, capitalized
    return matchedCategories.map(capitalizeEachWord).join(", ");
}

// Helper function to capitalize each word in a string
function capitalizeEachWord(string) {
    return string.replace(/\b\w/g, char => char.toUpperCase());
}

// Example usage with more complex input
// console.log(getCategoryFromInput("Healthy vegan soup for kids"));         // Output: "Low Fat, Vegan, Soup"
// console.log(getCategoryFromInput("Fancy gourmet lunch recipes"));         // Output: "Gourmet, Lunch"
// console.log(getCategoryFromInput("random meal for the week"));            // Output: "Random Meal For The Week"
console.log(getCategoryFromInput("Lentils soup")); // Output: "Bake, Chicken, Quick & Easy, Dinner"
