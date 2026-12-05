INTRODUCTION TO TYPESCRIPT Understanding JS JS --> high level, dynamically typed programming language used to build interactive applications ---> used for user interactivity and reactivity

how JS executes

let name = "Jane Doe" console.log(name)

Your write your JS source code
The JS engine parses the source code - the engine checks whether your code follows JS syntax rules parsing -> the process of analyzing code and determining whether it follows the syntax rules
The engine processes and executes the code
You get a result or an output
JS dynamic typing ---> Languages can be broadly classified as statically and dynamically typed languages dynamic typing ---> data type is determined at runtime e.g. Python, JS, Ruby, PHP static typing ---> data type is determined at compile time e.g. C++, Java, TS, Go,

interpreted language ---> executes and runs line by line compiled language ---> compile into an executable file before running---> at compile time we check for errors ---> runs through an entry point called main()

Typescript --> Is a programming language built on top of JS that adds static typing and other development-time features ---> It helps catch type-related errors before a program executes ---> It performs static type checking during development / compilation before the program executes

how does typescript run

write ts source code
ts compiler checks for types
ts is converted to plain js code
js executes and gives an output
TS outputs in your terminal ---> to run JS / Ts outside the browser we need to install node ---> node automatically comes with an engine that allows us to run JS outside the browser Initializing a TS Project

Install node

Verify node installation : node -v

npm init -y ---> generate a package.json file ---> package.json : contains project name, project version, dependencies

Install typescript npm install -D typescript npm install : install a package

Initialize typescript configuration npx tsc --init ---> creates a tsconfig.json file which tells the TS compiler how to process and check your project

Create a TS file with a .ts extension and write TS source code

Compile TS code : npx tsc --> looks for TS files in the project and generates corresponding JS files e.g index.ts ----> index.js 7.Execute the generated JS file e.g node index.js

type annotation -> explicitly declaring what type a variable should hold as a value

primitive types -> string, number, boolean

Type inference --> Typescript automatically determines the type of the variable based on value assigned -> This helps from not having to explicitly write type annotations

Arrays -> DS used to store multiple values in a single variable

let numbers = [1,2,3,4,5]

let arrayName : number[] = [values] let arrayName : string[] = [values]

Union types - allows an array to hold more than one type Tuple : allows us to hold multiple values of different types but at fixed positions

Functions -> Definition -> Why use functions? -> Parts of a function : function definition, function body , function call -> Syntax of a function : depends on language

  function func_name(possible params){
       //function body
  }
-> Return meaning : returns a value to the caller and signifies the end of a function -> Scope : local and global
-> Parameters and Arguments -> Hoisting -> Arrow functions -> Callback function

functions in TS -> Parameter type annotation

optional params --> use ?

TASK Using Typescript:

Write a function called calculateDiscount that:
Accepts a product price.
Accepts a discount percentage (default value: 10).
Returns the final price after applying the discount.
2.Write a function called createProfile that:

Accepts a name (required).
Accepts an age (optional).
Returns a string describing the user.
If age isn't provided, return "John's age is unknown".
3.Write a function called getGrade that:

Accepts a student's marks (0–100).
Returns:
70–100: "A"
60–69: "B"
50–59: "C"
40–49: "D"
Below 40: "F"
Objects --> Data structure that holds data in key-value pair(properties) format --> Mutable, --> The key is used to access the value --> The key must be unique --> The keys are usually strings --> The values can be of any data type

object type annotations object parameters and objects return types

type aliases & interfaces -> they allow us to define reusable structures for our data -> Type aliases : use type keyword optional and readonly properties optional -> not mandated to pass obect properties readonly -> property cannot be reassigned once object has been created intersection types : combining two or more types into a single type - uses &

let person = { name : "Jane", 'my age' : 30 }

