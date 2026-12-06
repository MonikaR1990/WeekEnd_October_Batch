//TypeScript = JavaScript + Type Safety

//TypeScript code is compled into JavaScript


let sname = "Bala"

sname = "Mani"  //TypeScript

console.log(sname)  //When it comes run TS into JS

//Variable Declartion

let username: string = "Mani"

let userId: number = 1010
let isActive: boolean = true
let userRecords: bigint = 4434324324545n;

console.log(userRecords)

//Write TypeScript
//        |
//Tyep checking 
//        |
// During Execution TS file transform on js
//        |
//     JS Execution

//Data Types

//string
//number
//boolean
//bigInt
//symbol
//null
//undefined

//array
//object
//any
//unkonwn
//void

//tuple
//union
//never

//class
//interface
//Type alias type

let fruits: string[] =  ["Apple", "Orange", "Mango"]

fruits.push("Banana")

let numbers: number[] = [1, 2, 3, 4, 5]

numbers.push(6);

console.log(numbers)

//Object

let user: {
    name: string
    age: number
    id: number
    city: string
} = {
    name: "Raghu",
    age: 25,
    id: 101,
    city: "Chennai"
}


let person : {
    pname: string,
    page: number
} = {
    pname: "Raghu",
    page: 25
}

let data: any = "Hello"

console.log(data.toUpperCase()) 

data = 100

//console.log(data.toUpperCase())

data = true

data = ["Apple", "Orange", "Mango"]

data = {
    name: "Raghu",
    age: 25
}

data = null

let info: unknown = "Hello"

//console.log(info.touppercase())  //Error

if(typeof info === "string") {
    console.log(info.toUpperCase())
}

function add(a: number, b: number): void
{
    console.log(a + b)
}

add(10, 20)

function sum(a: number, b: number): number
{
    return a + b;
}

let result = sum(10, 20)
console.log(result)

function getData(): string
{
    return "Hello"
}

console.log(getData())

let data1: [string, number, boolean, undefined, null] = ["Raghu", 25, true, undefined, null] //Tuple

let rank: string | number  = "First"  //Union

rank = 1

//rank = true 

// rank = null  //Error

function stop(): never
{
    throw new Error("Something went wrong")
}


function run(): never
{
    while(true)
    {
        console.log("Running..")
    }    
}   

//run()  //Infinite Loop

//class is a blueprint for creating objects with properties and methods. It allows you to define the structure and behavior of objects in a reusable way.

class Student 
{
    //Properties
    name: string        //Instance Variable or Member Variable orr class Variable
    rollNo: number      //Only Declaration so thre is need to assign value
    age: number

    constructor(name: string, rollNo: number, age: number)  //Constructor is a special method that is called when an object is created from a class. It is used to initialize the properties of the class.
    {
        this.name = name
        this.rollNo = rollNo
        this.age = age
    }
    displayStudentDetails(): void
    {
        console.log(`Name: ${this.name}`)
        console.log(`Roll No: ${this.rollNo}`)
        console.log(`Age: ${this.age}`)
    }
}

let student1 = new Student("Raghu", 101, 25)  //Object Creation
    
student1.displayStudentDetails()

let student2 = new Student("Bala", 102, 26)  //Object Creation

student2.displayStudentDetails()

let student3 = new Student("Mani", 103, 27)  //Object Creation

student3.displayStudentDetails()


class Employee
{
    name: string             //Instance Variable
    id: number
    salary: number
    dept: string
    constructor(ename: string, eid: number, esalary: number, edept: string)
    {
        this.name = ename             //local variable
        this.id = eid
        this.salary = esalary
        this.dept = edept
    }
    displayEmpDetails(): void
    {
        console.log(`Employee Name: ${this.name}`)
        console.log(`Employee ID: ${this.id}`)
        console.log(`Employee Dept: ${this.dept}`)
    }
    displayEmpSalary(): void
    {
        console.log(`Employee Name: ${this.name}`)
        console.log(`Employee ID: ${this.id}`)
        console.log(`Employee Salary: ${this.salary}`)
    }
}

let emp1 = new Employee("Ram", 101, 25000, "Accounts")
console.log("==================")
emp1.displayEmpDetails()
console.log("==================")
emp1.displayEmpDetails()
console.log("==================")


class Person
{
    name: string
    age: number
    constructor(name: string, age: number)
    {
        this.name = name
        this.age = age
    }
    display(): void
    {
        console.log(`Employee Name: ${this.name}`)
        console.log(`Employee Age: ${this.age}`)
    }
}

class Employees extends Person
{
    id: number
    constructor(name:string, age: number, id: number)
    {
        super(name, age)  //Call the constructor of the parent class
        this.id = id   
    }
    displayEmployeeDetails(): void
    {
        super.display()  //Call the display method of the parent class
        console.log(`Employee id: ${this.id}`)
    }
}

class Manager extends Employees
{
    dept: string
    constructor(name: string, age: number, id: number, dept: string)
    {
        super(name, age, id)
        this.dept = dept
    }
    displayManagerDetails(): void
    {
        super.displayEmployeeDetails()
        console.log(`Employee Department: ${this.dept}`)
    }
}

let emp2 = new Employees("Raghu", 25, 101)
emp2.displayEmployeeDetails()

//Abstraction

//Hiding the implementation details and showing only the functionality to the user.
//  In TypeScript, abstraction can be achieved using 
// 1. abstract classes  
// 2. interfaces

abstract class Animal
{
    abstract sound(): void   //abstract method is a method that is declared but not implemented in the abstract class. It must be implemented in the derived class.   

    eat(): void                //normal method
    { 
        console.log("Animal is eating")
    }
}

class Dog extends Animal //derived class
{
    sound(): void {
        console.log("Barking")
    }
}

class Cat extends Animal
{
    sound(): void {
        console.log("Meow")
    }
}


let a;

a = new Dog()
a.sound()
a.eat()

a = new Cat()
a.sound()

//Interface

interface NewAnimal
{
    sound(): void  //unimplemented method
    eat(): void
}

class NewDog implements NewAnimal
{
    sound(): void {
        console.log("Barking")
    }
    eat(): void {
        console.log("Eating....")
    }
}

class NewCat implements NewAnimal
{
    sound(): void 
    {
        console.log("Meow")
    }
    eat(): void {
        console.log("Eating........")
    }
}

//let na = new NewAnimal() //Interface we can't create object

let na;

na = new NewDog()
na.sound()

na = new NewCat()
na.sound()

interface Students
{
    name: string
    id: number
    course: string
    city?: string    //optional property

    display(): void
}

//Interface with Objects
let st1: Students = {
    name: "Bala",
    id: 878,
    course: "IT",
    city: "Trichy",

    display(): void {
       console.log(this.name)
       console.log(this.id)
       console.log(this.course) 
    },
}

//Interface with Array of Objects
interface Persons
{
    name: string
    id: number
}

let newPerson: Persons[] = [
    {name: "Bala", id: 101},
    {name: "Mani", id:102},
    {name: "Ram", id: 103}
]

interface Camera
{
    takePhoto(): void
}

interface Mobile
{
    makeCall(): void
}

interface FM
{
    hearSongs(): void
}

class AndriodPhone implements Camera, Mobile, FM
{
    takePhoto(): void {
      console.log  
    }
    makeCall(): void {
        
    }
    hearSongs(): void {
        
    }
}

//Access Specifiers

//private
//protected
//public

class Teacher
{
    private name: string = "Bala"

    display(): void
    {
        console.log(this.name)
    }
}

class Staff extends Teacher
{
    displayStaff(): void {
        console.log(this.name)
    }
}

let t = new Teacher()
console.log(t.name)

type ID = string | number

let empID: ID = 67687

type persons = {
    name: string
    id: number
}

let p1: persons = {
    name: "Bala",
    id: 101
}