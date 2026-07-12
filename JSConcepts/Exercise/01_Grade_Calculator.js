/* ✅ Grade Calculator:

Write a program that calculates and displays the letter grade for a given numerical score (e.g., A, B, C, D, or F) based on the following grading scale:

A: 90-100
B: 80-89
C: 70-79
D: 60-69
F: 0-59 
*/

const readline = require("readline");

const r1 = readline.createInterface(
    {
        input: process.stdin,
        output: process.stdout
    }
);
r1.question("Enter your Marks: ", function(input) 
{
    const marks = Number(input);

    let grade;

    if(marks>=90 && marks<=100)
    {
        grade = "A";
    }
    else if (marks>=80 && marks<=89)
    {
        grade = "B"
    }
    else if (marks>=70 && marks<=79)
    {
        grade = "C"
    }
    else if (marks>=60 && marks<=69)
    {
        grade = "D"
    }
    else if (marks>=0 && marks<=59)
    {
        grade = "E"
    }
    else
    {
        console.log("Enter the correct Marks");
    }
    console.log("Grade: ", grade);

    r1.close;
});