/** product: calculate the product of an array of numbers. */

// base case: if array is empty, return 1
// recursive case: multiply first element by product of rest of array
// product([2, 3, 4])
// 2 * product([3, 4])
// 2 * (3 * product([4]))
// 2 * (3 * (4 * product([])))
// 2 * (3 * (4 * 1))

function product(nums) {
  if (nums.length === 0) return 1;
  return nums[0] * product(nums.slice(1));

}

/** longest: return the length of the longest word in an array of words. */

// now for each word 

function longestIterative(words) {
  let longest;
  for (let word of words) {
    if (!longest || word.length > longest.length) {
      longest = word;
    }
  }
  return longest.length;
}

function longest(words) {
  if (words.length === 0) return 0;
  let wordLength = words[0].length;
  let longestOfRest = longest(words.slice(1));
  return Math.max(wordLength, longestOfRest);

}

/** everyOther: return a string with every other letter. */

function everyOther(str) {
  if (str.length === 0) return "";
  return str[0] + everyOther(str.slice(2));
}

/** isPalindrome: checks whether a string is a palindrome or not. */

// 

function isPalindrome(str) {
  // base case: if string length is 0 or 1, return true
  if (str.length <= 1) return true;
// recursive case: check first and last characters, then recurse on substring. the first and last characters should be the same then we should slice both ends and check the rest.
  if (str[0] !== str[str.length - 1]) return false;
  return isPalindrome(str.slice(1, -1));

}

/** findIndex: return the index of val in arr (or -1 if val is not present). */

function findIndex(arr, val) {
  // base case: if array is empty, return -1
  if (arr.length === 0) return -1;
  // recursive case: if first element is val, return 0; else recurse on rest of array
  if (arr[0] === val) return 0;
  // get index in rest of array recursively
  let indexInRest = findIndex(arr.slice(1), val); //call slice off first element and recurse rest
  if (indexInRest === -1) return -1;
  return indexInRest + 1;

}

/** revString: return a copy of a string, but in reverse. */

//"hello" -> "olleh" basically we take last character which is str.length -1 and add it to revString of rest of string

function revString(str) {
  //base case: if string is empty, return empty string
   if (arr.length === 0) return "";

    return str[str.length - 1] + revString(str.slice(0, -1)); // were are working inwards from the end of the string! so take the end character and add it to slice of string without last character.

}

/** gatherStrings: given an object, return an array of all of the string values. */

function gatherStrings(obj) {
  let result = [];

  for (let key in obj) {
    let val = obj[key];

    if (typeof val === "string") {
      result.push(val);
    }

    else if (typeof val === "object" && val !== null && !Array.isArray(val)) {
      result = result.concat(gatherStrings(val));
    }

  }

  return result;
}



/** binarySearch: given a sorted array of numbers, and a value,
 * return the index of that value (or -1 if val is not present). */

function binarySearch(arr, val) {

}

module.exports = {
  product,
  longest,
  everyOther,
  isPalindrome,
  findIndex,
  revString,
  gatherStrings,
  binarySearch
};
