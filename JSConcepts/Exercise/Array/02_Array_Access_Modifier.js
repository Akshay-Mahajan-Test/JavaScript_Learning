
// Access Modifiers

let statuses = ["Pass", "Skip", "Fail", "Blocked"];

console.log(statuses.length);
console.log(statuses.at(+1));
console.log(statuses.at(-2));


// Modification Array

statuses[2] = "Blocked due failure";
console.log(statuses);
console.log(statuses.length);
