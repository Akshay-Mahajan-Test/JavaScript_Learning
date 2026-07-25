// Higher Order Function

function square(number)
{
    console.log(number*number);
}

function calculate (callback, value)
{
    callback(10);
}

calculate(square);



// Another example

function muliplyBy(multiplier)
{
    return function(number)
    {
        return number * multiplier;
    };
}

const double = muliplyBy(2);
console.log(double(10));