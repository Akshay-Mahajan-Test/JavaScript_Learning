
function calculateDiscounts(price, percentage) {
    let discount = price * percentage;
    let finalPrice = price - discount;
    console.log(`This is the discount amount : ${discount}`);
    console.log(`This is final price only for you : ${finalPrice}`);
}


calculateDiscounts(1000, 0.18);


// Function Expression :- Firstly calling as Fully hoisted function.
callNamePerson("Akshay Mahajan");

function callNamePerson(name)
{
    console.log(`Hi! I'm ${name}`);
}


// Anonymous Function:- Without name of the function

const callNameCity = function(city)
{
    console.log(`I'm leaving in ${city}.`);
}

callNameCity("Jalgoan");


callNamePerson("Shweta Vinayak Patil");
callNameCity("Pune");


// Arrow Function
const greet = () => {
    console.log("HI! I'm Boss");
};




