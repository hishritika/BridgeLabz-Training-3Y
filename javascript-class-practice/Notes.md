-> JavaScript Array and String Methods – . Higher-Order Functions (HOF)

A Higher-Order Function is a function that takes another function as an argument or returns a function.
Examples: map(), filter(), some(), every(), and forEach().let arr = [2, 3, 4, 5, 6];

let result = arr.filter((value) => value > 3);
console.log(result);
[4, 5, 6]
* Here, filter() accepts a callback function and returns a new array containing values greater than 3.2. push()
Adds one or more elements to the end of an array. It modifies the original array.let arr = [2, 3, 4];

arr.push(10, 20);
console.log(arr);
[2, 3, 4, 10, 20]3. pop()

* Removes the last element from an array and returns the removed element.let arr = [2, 3, 4, 5];

let result = arr.pop();

console.log(result);
console.log(arr);
5
[2, 3, 4]4. unshift()
* Adds one or more elements to the beginning of an array.let arr = [3, 4, 5];

arr.unshift(1, 2);

console.log(arr);
[1, 2, 3, 4, 5]5. shift()
* Removes the first element from an array and returns the removed element.let arr = [10, 20, 30, 40];

let result = arr.shift();

console.log(result);
console.log(arr);
10
[20, 30, 40]6. filter()
* Returns a new array containing only those elements that satisfy a condition. The original array remains unchanged.let arr = [2, 4, 5, 7, 8];

let result = arr.filter((value) => value > 5);

console.log(result);
[7, 8]Using if and returnlet arr = [2, 4, 5, 7, 8];

let result = arr.filter((value, index) => {
if (value > 5) {
return true;
}
return false;
});

console.log(result);
[7, 8] 
* The callback receives value and index. Returning true keeps an element, while returning false excludes it.7. map()
Creates a new array by transforming every element of the original array.let arr = [2, 3, 4, 5];

let result = arr.map((value) => value * 2);

console.log(result);
[4, 6, 8, 10]
The original array remains unchanged.8. indexOf()
Returns the index of the first occurrence of a value. If the value is not found, it returns -1.let arr = [2, 4, 2, 6, 8];

console.log(arr.indexOf(2));
console.log(arr.indexOf(6));
console.log(arr.indexOf(100));
0
3
-1
To access the element at the returned index:let index = arr.indexOf(6);

console.log(arr[index]);
69. lastIndexOf()
Returns the index of the last occurrence of a value.let arr = [2, 4, 2, 6, 2];

console.log(arr.lastIndexOf(2));
4
Remember: array indexing starts from 0.10. includes()
Checks whether an array contains a particular value. It returns true or false.let arr = [10, 20, 30, 40];

console.log(arr.includes(20));
console.log(arr.includes(100));
true
false11. some()
Returns true if at least one element satisfies the given condition. Otherwise, it returns false.let arr = [2, 4, 6, 8, 10];

let result = arr.some((value) => value > 8);

console.log(result);
true
Explanation: 10 is greater than 8, so the result is true.12. every()
Returns true only if every element satisfies the given condition.let arr = [10, 20, 30, 40];

let result = arr.every((value) => value > 5);

console.log(result);
true
Now try this:console.log(arr.every((value) => value > 15));
false
Explanation: The value 10 is not greater than 15.13. forEach()
Executes a callback function once for each element of an array. It is commonly used to print or process values. It does not create a new array.let arr = [10, 20, 30];

arr.forEach((value, index) => {
console.log(value, index);
});
10 0
20 1
30 2
Here:
value represents the current element.
index represents the position of that element.
14. Spread Operator (...)
The spread operator expands the elements of an array. It can be used to combine arrays.let arr1 = [2, 4, 6];
let arr2 = [8, 10];

let result = [...arr1, ...arr2];

console.log(result);
[2, 4, 6, 8, 10]15. concat()
Combines two or more arrays and returns a new array.let arr1 = [2, 4, 6];
let arr2 = [8, 10];

let result = arr1.concat(arr2);

console.log(result);
[2, 4, 6, 8, 10]
Both spread syntax and concat() can combine arrays without modifying the original arrays.16. join()
Converts array elements into a string using a specified separator.let arr = [2, 4, 6, 8];

console.log(arr.join("&"));
console.log(arr.join("-"));
console.log(arr.join(" "));
2&4&6&8
2-4-6-8
2 4 6 8
If no separator is provided, join() uses a comma.17. toString()
Converts a value into a string. For a number, it produces the number's text representation.let num = 56789;

let result = num.toString();

console.log(result);
console.log(typeof result);
56789
string
The displayed number looks the same, but its data type has changed from number to string.18. slice()
Returns a selected portion of an array without modifying the original array.
Syntax:array.slice(start, end);
The start index is included, but the end index is excluded.let arr = [10, 20, 30, 40, 50, 60];

console.log(arr.slice(2));
console.log(arr.slice(1, 4));
console.log(arr);
[30, 40, 50, 60]
[20, 30, 40]
[10, 20, 30, 40, 50, 60]19. flat()
Converts a nested array into a less deeply nested array. The Infinity argument flattens all levels.let arr = [3, [4, [5], [7, [8, [3, [9, [0]]]]]]];

let result = arr.flat(Infinity);

console.log(result);
[3, 4, 5, 7, 8, 3, 9, 0]
By default, flat() flattens only one level.20. split()
Splits a string into an array based on a specified separator.let str = "satya";

console.log(str.split(""));
console.log(str.split("t"));
["s", "a", "t", "y", "a"]
["sa", "ya"]
Explanation:
split("") separates the string into individual characters.
split("t") separates the string wherever the character t occurs.
21. reverse()
Reverses the order of elements in an array. It modifies the original array.let arr = ["s", "a", "t", "y", "a"];

let result = arr.reverse();

console.log(result);
console.log(arr);
["a", "y", "t", "a", "s"]
["a", "y", "t", "a", "s"]
Important: reverse() changes the original array. To reverse a string, you can combine split(), reverse(), and join().let str = "satya";

let result = str.split("").reverse().join("");

console.log(result);
aytas22. trimStart()
Removes whitespace from the beginning of a string.let str = " Hello ";

console.log(str.trimStart());
"Hello "23. trimEnd()
Removes whitespace from the end of a string.let str = " Hello ";

console.log(str.trimEnd());
" Hello"24. trim()
Removes whitespace from both the beginning and the end of a string.let str = " Hello JavaScript ";

console.log(str.trim());
"Hello JavaScript"


These methods return a new string; they do not modify the original string.