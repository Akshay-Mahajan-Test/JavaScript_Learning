// Adding one element in the Array
let Array1 = ["Apple", "Banana", "Cherry", "Mango"];
console.log(Array1 + ": Current length of Array = " + Array1.length);
Array1.push("Stawberry");
console.log(Array1);
console.log("After length of Array = " + Array1.length);

console.log(
  "============================ Test Data ============================",
);

// Adding multiple elements in the Array
let Array2 = ["Ramesh", "Ganesh", "Suresh"];
console.log(Array2 + ": Current length of Array = " + Array2.length);
Array2.push("Mangesh", "Hitesh");
console.log(Array2);
console.log("After length of Array = " + Array2.length);

console.log(
  "============================ Test Data ============================",
);

//Adding the elements from start the array
let Array3 = [10, 20, 30, 40, 50];
Array3.unshift(0);
console.log(Array3);

console.log(
  "============================ Test Data ============================",
);

// Removing the last element form the Array

let Array4 = [1, 2, 3, 4, 5, 6];
Array4.pop();
console.log(Array4);

console.log(
  "============================ Test Data ============================",
);

// Removing the first element from the Array

let Array5 = ["Aurangabad", "Jalgoan", "Nashik", "Pune", "Ahilyanagar"];
Array5.shift();
console.log(Array5);

console.log(
  "============================ Test Data ============================",
);

// Removing the elements from the middle of the Array

let Array6 = ["Apple", "Banana", "Cherry", "Mango", "Stawberry"];
Array6.splice(2, 1);
console.log(Array6);

console.log(
  "============================ Test Data ============================",
);

//
let Array7 = ["Aurangabad", "Jalgoan", "Nashik", "Pune", "Ahilyanagar"];
Array7.slice(2, 1, "Japan");
console.log(Array7);

console.log(
  "============================ Test Data ============================",
);
