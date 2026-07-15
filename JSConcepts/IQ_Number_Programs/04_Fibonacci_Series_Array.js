// Print the Fibonacci series in the Array from 1st to 20th number.

let num = 20;
let first = 0;
let second = 1;
let fibonaccieArr = [];

for (let i = 0; i <= num; i++) {
  fibonaccieArr.push(first);

  let next = first + second;

  first = second;
  second = next;
}

console.log(fibonaccieArr);
