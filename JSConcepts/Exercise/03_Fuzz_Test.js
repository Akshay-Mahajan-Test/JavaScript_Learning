// Write a program that prints numbers from 1 to 100. However, 
// for multiples of 3, print "Fizz" instead of the number, 
// and for multiples of 5, print "Buzz." 
// For numbers that are multiples of both 3 and 5, print "FizzBuzz."


function checkNumber(number)
{
   
        if (number % 3 === 0 && number % 5 ===0)
            {
                return "FizzBuzz";
            }
        else if (number % 5 === 0)
            {
                return "Buzz";
            }
        else if (number % 3 === 0)
            {
                return "Fizz";
            }
        else
            {
                return "Not Valid";
            }
    
}

let number = 45;
let type = checkNumber(number);

console.log(type);

