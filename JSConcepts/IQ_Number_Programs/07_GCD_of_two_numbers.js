// Find oot the Greated common divisor (GCD)
//It means: The largest number that can divide both numbers without any remainder.

// Solution 1

let num1 = 12;
let num2 = 18;
let gcd = 0;

for(let i = 1; i <= num1 && i <= num2; i++)
{
    if(num1 % i === 0 && num2 % i === 0)
    {
       gcd = i;
    }
}

console.log("GCD of ", num1, "and", num2, "is", gcd);


// Solution 2

let num1 = 12;
let num2 = 18;
let gcd = 0;

let smallest = num1 < num2 ? num1 :num2;

for(let i = 1; i <= smallest; i++)
{
    if(num1 % i === 0 && num2 % i === 0)
    {
       gcd = i;
    }
}

console.log("GCD of ", num1, "and", num2, "is", gcd); 