

const arr1 = [10, 12, 15, 45, 78];

arr1.forEach(arr => {
    console.log(`Checked ${arr}`);
})

const employees = ["Akshay", "Shweta", "Priyanka", "Yash"];

const cities = ["Pune", "Jalgoan", "Ankaleshwar", "Kharadi"];

const empolyeeDetails = employees.map((employee, index) => {
    return {
        employee : employee,
        city : cities[index]
    };
});
 -
console.log(empolyeeDetails);