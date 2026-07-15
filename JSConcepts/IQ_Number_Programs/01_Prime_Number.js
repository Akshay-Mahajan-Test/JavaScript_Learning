// Check whether a number is prime or not

let num = 19;
let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else  // true
{
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}
if (isPrime) {
  console.log("This number is a Prime Number : ", num);
} else {
  console.log("This number is not a Prime Number : ", num);
}
