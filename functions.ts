// param type annotation
function add(a:number ,b:number){
    return a+b
}

let sum1 = add(12,25)
console.log(sum1)

// param type annotation with function return type
function add_values(a:number, b:number) : number{
    return a + b
}

// functions that don't return a value : void (simply performs an action, nothing is returned as a result)

function greeting(name : string) :void{
    console.log("hello" , name)
}

greeting("Jack")

function hello(name ?: string) :void{
    console.log('Hello ${name}')
}

hello("Anne")
hello()

// TASK
// Write a function called calculateDiscount that:
// Accepts a product price.
// Accepts a discount percentage (default value: 10).
// Returns the final price after applying the discount.


function calculateDiscount(price: number, discount: number = 10) {
    return price - (price * discount / 100);
}

let prod = calculateDiscount(200);
console.log(prod); 

// 2.Write a function called createProfile that:

// Accepts a name (required).
// Accepts an age (optional).
// Returns a string describing the user.
// If age isn't provided, return "John's age is unknown".


function createProfile(name: string, age?: number): string {
    if (age === undefined) {
        return `${name}'s age is unknown`;
    }
    return `${name} is ${age} years old`;
}

console.log(createProfile("Mary"));       
console.log(createProfile("Husna", 20));

// 3.Write a function called getGrade that:

// Accepts a student's marks (0–100).
// Returns:
// 70–100: "A"
// 60–69: "B"
// 50–59: "C"
// 40–49: "D"
// Below 40: "F"


function getGrade(marks: number): string {
    if (marks >= 70) {
        return "A";
    } else if (marks >= 60) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else if (marks >= 40) {
        return "D";
    } else {
        return "F";
    }
}

console.log(getGrade(66)); 
console.log(getGrade(25)); 