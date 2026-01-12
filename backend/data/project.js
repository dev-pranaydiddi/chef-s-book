// // Function to remove stop words
// function removeStopWords(words) {
//     const stopWords = ["the", "and", "is", "with" ,"recipe","recipes","food","foods", "in", "of", "a"]; // Extend this list as needed
//     return words.filter(word => !stopWords.includes(word.toLowerCase()));
// }

// // Function to generate N-grams (bigrams, trigrams, etc.)
// function generateNgrams(words, n) {
//     let ngrams = [];
//     for (let i = 0; i <= words.length - n; i++) {
//         ngrams.push(words.slice(i, i + n).join(" "));
//     }
//     return ngrams;
// }

// // Main function to extract keywords and combinations
// function extractKeywordsAndCombinations(input) {
//     // Step 1: Split input into words
//     const words = input.split(" ");

//     // Step 2: Remove stop words
//     const keywords = removeStopWords(words);
    
//     // Step 3: Generate bigrams (you can change `2` to any n for n-grams)
//     const bigrams = generateNgrams(keywords, 2);
    
//     // Step 4: Generate specific combinations like "chicken fried" and "chicken rice"
//     let specificCombinations = [];
//     if (keywords.length >= 3) {
//         specificCombinations.push(keywords[0] + " " + keywords[1]); // "chicken fried"
//         specificCombinations.push(keywords[0] + " " + keywords[2]); // "chicken rice"
//     }

//     // Combine results (unique values) into a final result array
//     const allResults = [...new Set([...bigrams, ...specificCombinations,...keywords])];

//     return allResults;
// }

// // Input string
// const input = "chicken fried rice and tomato sauce";

// // Extract keywords, bigrams, and specific combinations
// const extractedKeywords = extractKeywordsAndCombinations(input);

// // Output results
// console.log("Extracted Keywords and Combinations:", extractedKeywords);

// let query = {
//     $or: extractedKeywords.map(keyword => {
//       return { name: { $regex: keyword, $options: "i" } };
//     })
//   };
//   console.log(query.$or);

// Function to remove stop words
function removeStopWords(words) {
    const stopWords = ["the", "and", "foods","food","recipe","recipes", "is", "in", "of", "a"];
    return words.filter(word => !stopWords.includes(word.toLowerCase()));
}

// Function to generate N-grams (e.g., bigrams, trigrams, etc.) for any length
function generateNgrams(words, n) {
    let ngrams = [];
    for (let i = 0; i <= words.length - n; i++) {
        ngrams.push(words.slice(i, i + n).join(" "));
    }
    return ngrams;
}

// Main function to dynamically extract ordered combinations based on input length
function extractOrderedCombinations(input) {
    const words = input.split(" ");
    const keywords = removeStopWords(words);
    
    // Result to store all ordered combinations
    let orderedCombinations = [];
    
    // Generate n-grams from bigrams (n=2) to n-grams of full input length
    for (let n = 2; n <= keywords.length; n++) {
        orderedCombinations = orderedCombinations.concat(generateNgrams(keywords, n));
    }

    return orderedCombinations;
}

// Input string (dynamic input can change)
const input = "protein rich foods";  // You can replace this with any other input

// Extract ordered combinations (n-grams)
let orderedCombinations = extractOrderedCombinations(input);


// Construct MongoDB query based on extracted ordered combinations
let query = {
  $or: orderedCombinations.map(combination => {
    return { name: { $regex: combination, $options: "i" } };
  })
};

// Output the constructed query (this would be used in your MongoDB environment)
console.log(orderedCombinations,query.$or);

// Sample MongoDB query execution (to be run in your MongoDB shell or environment)
// db.recipes.find(query);
