// Print the fibonacci series from the 1 to 20th

let first = 0;
let second = 1;
let num = 20;

for (let i = 1; i <= num; i++) {
  console.log(first);

  let next = first + second;
  first = second;
  second = next;
}
