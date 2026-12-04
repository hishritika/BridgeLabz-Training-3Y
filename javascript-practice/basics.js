//Q1

// function abc(){
//     //Input: nums = [12, 45, 7, 89, 23]
//     let arr = [12, 45, 7, 89, 23]
//     let max = arr[0];
//     for(let i = 1; i < arr.length; i++){
//         if(arr[i]>max){
//             max = arr[i]
//         }
//     }
//     console.log(max)
// }
// abc()

//Q2


// function abc() {
//     // Input: nums = [12, -5, 7, 2, 23]
//     let arr = [12, -5, 7, 2, 23];
//     let min = arr[0];

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i];
//         }
//     }

//     console.log(min);
// }
// abc();


//Q3 


// function abc() {
//     let arr = [10, 5, 10, 8, 7];

//     let largest = -Infinity;
//     let secondLargest = -Infinity;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > largest) {
//             secondLargest = largest;
//             largest = arr[i];
//         } else if (arr[i] < largest && arr[i] > secondLargest) {
//             secondLargest = arr[i];
//         }
//     }

//     if (secondLargest === -Infinity) {
//         console.log(-1);
//     } else {
//         console.log(secondLargest);
//     }
// }

// abc();


//Q4 


// function abc() {
//     let arr = [1, 2, 3, 4, 5];

//     let left = 0;
//     let right = arr.length - 1;

//     while (left < right) {
//         let temp = arr[left];
//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }

//     console.log(arr);
// }

// abc();


//Q5


// function abc() {
//     let arr = [1, 2, 2, 4, 7];
//     let isSorted = true;

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < arr[i - 1]) {
//             isSorted = false;
//             break;
//         }
//     }

//     console.log(isSorted);
// }

// abc();


//Q6 

// function xyz(){
//     //Input: nums = [1, 1, 2, 2, 3]
//     let arr = [1, 1, 2, 2, 3]
//     let k = 0;
//     for(let i = 0; i <arr.length; i++){
//         let count = 1

//     while (i < arr.length-1 && arr[i]==arr[i+1]){
//         count++
//         i++;
//     }

//     arr[k++] = arr[i]
//     }
//     // console.log(arr.slice(0,k));
//     for(let i = 0; i <k; i++){
//         console.log(arr[i])
//     }
// }
// xyz()

//Q7 

// function movezero(){
//     //Input: nums = [0, 1, 0, 3, 12]
//     let arr = [0, 1, 0, 3, 12]
//     let j = 0;
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]!=0){
//             arr[j] = arr[i];
//             j++
//         }
//     }
//     for (let i = j; i < arr.length; i++){
//         arr[i] = 0
//     }
//     console.log(arr);
// }
// movezero()

//Q8

// function search(){
//     //Input: nums = [4, 9, 2, 7], target = 2
//     let arr = [4, 9, 2, 7];
//     let target = 2;
//     let left = 0;
//     let right = arr.length-1;
//     while (left < right){
//         if(arr[left]==right){
//             if((arr[left]==target)){
//                 console.log(left);
//             }
//             if(arr[right]==target){
//                 console.log(right)
//             }

//             left++, right--;
//         }
//         console.log(arr);
//     }
// }
// search()

//Q9 


// function abc() {
//     let arr = [1, 2, 3, 4, 6];

//     let even = 0;
//     let odd = 0;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             even++;
//         } else {
//             odd++;
//         }
//     }

//     console.log({ even: even, odd: odd });
// }

// abc();

//Q10 


// function abc() {
//     let arr = [1, 2, 3, 4, 5];
//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         sum = sum + arr[i];
//     }

//     console.log(sum);
// }

// abc();


//Q11


// function abc() {
//     let arr = [10, 20, 30, 40];

//     if (arr.length === 0) {
//         console.log(null);
//         return;
//     }

//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         sum = sum + arr[i];
//     }

//     let average = sum / arr.length;

//     console.log(average);
// }

// abc();


//Q12


// function abc() {
//     let arr = [1, 2, 3, 2, 4, 2, 5];
//     let target = 2;
//     let count = 0;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             count++;
//         }
//     }

//     console.log(count);
// }

// abc();


//Q13


// function abc() {
//     let arr = [1, 2, 2, 2, 3, 4];
//     let target = 2;

//     let first = -1;
//     let last = -1;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             if (first === -1) {
//                 first = i;
//             }

//             last = i;
//         }
//     }

//     console.log([first, last]);
// }

// abc();


//Q14


// function abc() {
//     let a = [1, 3, 5];
//     let b = [2, 4, 6];

//     let i = 0;
//     let j = 0;
//     let result = [];

//     while (i < a.length && j < b.length) {
//         if (a[i] < b[j]) {
//             result.push(a[i]);
//             i++;
//         } else {
//             result.push(b[j]);
//             j++;
//         }
//     }

//     while (i < a.length) {
//         result.push(a[i]);
//         i++;
//     }

//     while (j < b.length) {
//         result.push(b[j]);
//         j++;
//     }

//     console.log(result);
// }

// abc();


//Q15


// function abc() {
//     let arr = [3, 0, 1];

//     let n = arr.length;
//     let total = (n * (n + 1)) / 2;
//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         sum = sum + arr[i];
//     }

//     let missing = total - sum;

//     console.log(missing);
// }

// abc();


//Q16 


// function abc() {
//     let arr = [2, 8, 5, 10, 3];
//     let threshold = 5;
//     let result = [];

    // for (let i = 0; i < arr.length; i++) {
    //     if (arr[i] > threshold) {
    //         result.push(arr[i]);
    //     }
    // }

//     console.log(result);
// }

// abc();


//Q17


// function abc() {
//     let arr = [1, 2, 3, 4, 5];

//     if (arr.length === 0) {
//         console.log([]);
//         return;
//     }

//     let first = arr[0];

//     for (let i = 0; i < arr.length - 1; i++) {
//         arr[i] = arr[i + 1];
//     }

//     arr[arr.length - 1] = first;

//     console.log(arr);
// }

// abc();


//Q18


// function abc() {
//     let arr = [1, 2, 3, 4, 5];

//     if (arr.length === 0) {
//         console.log([]);
//         return;
//     }

//     let last = arr[arr.length - 1];

//     for (let i = arr.length - 1; i > 0; i--) {
//         arr[i] = arr[i - 1];
//     }

//     arr[0] = last;

//     console.log(arr);
// }

// abc();


//Q19


// function abc() {
//     let arr = [1, 2, 3, 4, 5, 6, 7];
//     let k = 3;
//     let n = arr.length;

//     if (n === 0) {
//         console.log(arr);
//         return;
//     }

//     k = k % n;

//     // Reverse the complete array
//     let left = 0;
//     let right = n - 1;

//     while (left < right) {
//         let temp = arr[left];
//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }

//     // Reverse the first k elements
//     left = 0;
//     right = k - 1;

//     while (left < right) {
//         let temp = arr[left];
//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }

//     // Reverse the remaining elements
//     left = k;
//     right = n - 1;

//     while (left < right) {
//         let temp = arr[left];
//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }

//     console.log(arr);
// }

// abc();


//Q20 


// function abc() {
//     let a = [1, 2, 2, 3];
//     let b = [2, 3, 4];

//     let result = [];

//     for (let i = 0; i < a.length; i++) {
//         if (!result.includes(a[i])) {
//             result.push(a[i]);
//         }
//     }

//     for (let i = 0; i < b.length; i++) {
//         if (!result.includes(b[i])) {
//             result.push(b[i]);
//         }
//     }

//     console.log(result);
// }

// abc();


//Q21


// function abc() {
//     let a = [1, 2, 2, 3];
//     let b = [2, 2, 4];

//     let result = [];

//     for (let i = 0; i < a.length; i++) {
//         if (b.includes(a[i]) && !result.includes(a[i])) {
//             result.push(a[i]);
//         }
//     }

//     console.log(result);
// }

// abc();


//Q22 


// function abc() {
//     let arr = [1, 2, 2, 3, 1, 2];
//     let freq = {};

//     for (let i = 0; i < arr.length; i++) {
//         if (freq[arr[i]] === undefined) {
//             freq[arr[i]] = 1;
//         } else {
//             freq[arr[i]]++;
//         }
//     }

//     console.log(freq);
// }

// abc();


//Q23


// function abc() {
//     let arr = [4, 2, 4, 3, 2, 4, 2];
//     let freq = {};

//     for (let i = 0; i < arr.length; i++) {
//         if (freq[arr[i]] === undefined) {
//             freq[arr[i]] = 1;
//         } else {
//             freq[arr[i]]++;
//         }
//     }

//     let maxFreq = 0;
//     let answer = Infinity;

//     for (let key in freq) {
//         let num = Number(key);

//         if (freq[key] > maxFreq) {
//             maxFreq = freq[key];
//             answer = num;
//         } else if (freq[key] === maxFreq && num < answer) {
//             answer = num;
//         }
//     }

//     console.log(answer);
// }

// abc();


//Q24


// function abc() {
//     let arr = [4, 1, 2, 1, 2];
//     let unique = 0;

//     for (let i = 0; i < arr.length; i++) {
//         unique = unique ^ arr[i];
//     }

//     console.log(unique);
// }

// abc();


//Q25


// function abc() {
//     let a = [1, 2, 3];
//     let b = [1, 2, 3];

//     let equal = true;

//     if (a.length !== b.length) {
//         equal = false;
//     } else {
//         for (let i = 0; i < a.length; i++) {
//             if (a[i] !== b[i]) {
//                 equal = false;
//                 break;
//             }
//         }
//     }

//     console.log(equal);
// }

// abc();


//Q26


// function abc() {
//     let arr = [1, 5, 7, -1, 5];
//     let target = 6;
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (arr[i] + arr[j] === target) {
//                 let x = Math.min(arr[i], arr[j]);
//                 let y = Math.max(arr[i], arr[j]);

//                 let exists = false;

//                 for (let k = 0; k < result.length; k++) {
//                     if (result[k][0] === x && result[k][1] === y) {
//                         exists = true;
//                         break;
//                     }
//                 }

//                 if (!exists) {
//                     result.push([x, y]);
//                 }
//             }
//         }
//     }

//     console.log(result);
// }

// abc();


//Q27


// function abc() {
//     let arr = [1, 5, 7, -1, 5];
//     let target = 6;
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (arr[i] + arr[j] === target) {
//                 let x = Math.min(arr[i], arr[j]);
//                 let y = Math.max(arr[i], arr[j]);

//                 let exists = false;

//                 for (let k = 0; k < result.length; k++) {
//                     if (result[k][0] === x && result[k][1] === y) {
//                         exists = true;
//                         break;
//                     }
//                 }

//                 if (!exists) {
//                     result.push([x, y]);
//                 }
//             }
//         }
//     }

//     console.log(result);
// }

// abc();


//Q28


// function abc() {
//     let arr = [1, 0, 1, 1, 0, 0];

//     let count = 0;

//     // Count the zeroes
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === 0) {
//             count++;
//         }
//     }

//     // Place zeroes first, then ones
//     for (let i = 0; i < arr.length; i++) {
//         if (i < count) {
//             arr[i] = 0;
//         } else {
//             arr[i] = 1;
//         }
//     }

//     console.log(arr);
// }

// abc();


//Q29


// function abc() {
//     let arr = [7, 1, 5, 3, 6, 4];

//     let min = arr[0];
//     let maxDiff = 0;

//     for (let i = 1; i < arr.length; i++) {
//         let diff = arr[i] - min;

//         if (diff > maxDiff) {
//             maxDiff = diff;
//         }

//         if (arr[i] < min) {
//             min = arr[i];
//         }
//     }

//     console.log(maxDiff);
// }

// abc();



//Q30


// function abc() {
//     let arr = [16, 17, 4, 3, 5, 2];
//     let leaders = [];
//     let maxRight = -Infinity;

//     for (let i = arr.length - 1; i >= 0; i--) {
//         if (arr[i] >= maxRight) {
//             leaders.push(arr[i]);
//             maxRight = arr[i];
//         }
//     }

//     leaders.reverse();

//     console.log(leaders);
// }

// abc();



//Q -> okay ek Q h jiska input h 
// input=>str = "asamsatya"
// ouput=> a am satya 

// mujhe js mai code do

// let str = "asamsatya";

// let result = str[0] + " " + str.slice(1, 3) + " " + str.slice(3);

// console.log(result);


// Q -> given array 
// let a = [3, 5, 7, 8, 9]
// 3 -> buy
// 5 -> sell 

// find the profit in js


// let a = [3, 5, 7, 8, 9];

// let buy = a[0];
// let profit = 0;

// for (let i = 1; i < a.length; i++) {
//     if (a[i] - buy > profit) {
//         profit = a[i] - buy;
//     }

//     if (a[i] < buy) {
//         buy = a[i];
//     }
// }

// console.log("Maximum Profit:", profit);


















