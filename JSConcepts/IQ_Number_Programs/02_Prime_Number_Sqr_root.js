
let num = 29;

let isPrime = true;

if(num <= 1)
{
    isPrime = false;
}
else{
    for(let i = 2; i <= Math.sqrt(num); i++)
    {
        if(num % 2 === 0 )
        {
            isPrime = false;
            break;
        }
    }
}

if(isPrime)
{
    console.log("THis is Prime NUmber : ", num);
}
else{
    console.log("This is not a Prime Number : ", num);
}