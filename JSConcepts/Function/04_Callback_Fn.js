
function callNamePerson(name)
{
    console.log(`My name is ${name}`);
}

function userDetails(callback)
{
    callback("Akshay Mahajan");
}

userDetails(callNamePerson);



function loginPage(verifyDashboard)
{
    verifyDashboard("Verification is Completed!");
}

function dashBoard(page)
{
    console.log(`Login Page ${page}`);
}


loginPage(dashBoard);


