// 1 — Looping Through an Array
const numbers = [10, 20, 30, 40];

// // 1. for loop
// for (let i = 0;i < numbers.length;i++) {
//      console.log(numbers[i]); 
//     }

// // 2. forEach
// numbers.forEach((n) => {
//     console.log(n);
// });

// // 3. for...of
// for (const n of numbers) { 
//     console.log(n); }

// // 4. for...in
// for (const i in numbers) { 
//     console.log(numbers[i]);
//  }


// // 2 — Loop Through an Object
// const student = {
//   name: "Bala",
//   age: 21,
//   grade: "A"
// };
// for(const key in student) {
//     console.log(key,student[key]);
// }


// 3 — Using map()
// const marks = [50, 60, 70, 80];
// const reduced = marks.map(mark => mark - 10);
// console.log(reduced);   


// // 4 — Using filter()
// const values = [5, 12, 8, 25, 3, 15];
//     const num = values.filter(n => n > 10);
// console.log(num);


//  5 — Using reduce()
// const nums = [5, 10, 15, 20];
// const total = nums.reduce((total, n) => total + n, 0);
// console.log(total);
