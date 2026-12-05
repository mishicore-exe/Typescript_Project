let student1: {
    name : string;
    age : number;
    course : string;
    isEnrolled : boolean 
} = {
    name : "Mitchelle",
    age : 19,
    course : "Comp Science",
    isEnrolled : true
}


let student2 = {
    name : "Jane",
    age : 30,
    course : "Information Technology",
    isEnrolled : true
}

// type alliases

type Student = {
    name : string;
    age : number;
    course : string
}


let student3 : Student = {
    name : "John",
    age : 22,
    course : "Nursing"
}


let student4 : Student = {
    name : "Jill",
    age : 22,
    course : "Nursing"
}

type Username = string 

let name : Username = "Anne"
let name2 : string

type Scores = number[]

let scores : Scores = [70,60,80,90]

// type interface

interface Person {
    name : string;
    age : number;
    job_title :string
}

interface Teacher extends Person {
    teacher_id : number;
    subjects : string[]
}

let person1 : Person = {
    name : "Alex",
    age : 27,
    job_title : "SRE Engineer"
}

let teacher : Teacher  ={
    name : "Mary",
    age : 40,
    job_title : 'Teacher',
    teacher_id : 12,
    subjects : ['English','French']
}

console.log(teacher)

// optional or read only properties
type Vehicle = {
    readonly no_of_doors : number;
    engine_size ? : string
}

type Toyota = {
    yom : number
}

type Premio = Toyota & Vehicle

let car1 : Premio ={
    no_of_doors : 4,
    engine_size : " 2000CC",
    yom : 2018
}

console.log(student1)
console.log(student2)

// objects as function parameters
function displayStudent (student: {name: String; age:number; course:string}):void{
    console.log(student.name)
    console.log(student.age)
    console.log(student.course)
}

displayStudent({
    name: "Anne",
    age : 23,
    course: "Software Engineering"
})

// ojects as function return types
function createStudent():{name : string; age : number;} {
    return {
        name : "Jack",
        age : 21
    }
}

