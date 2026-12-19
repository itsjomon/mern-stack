// const std1 = {
//     name: "nick",
//     age: 19,
//     marks: 95,
//     getMarks: function () {
//         return this.marks;
//     },
// };

// const std2 = {
//     name: "adam",
//     age: 18,
//     marks: 97,
//     getMarks: function () {
//         return this.marks;
//     },
// };

// const std3 = {
//     name: "eve",
//     age: 19,
//     marks: 89,
//     getMarks: function () {
//         return this.marks;
//     },
// };


// === Object Prototypes ===
// Prototypes are the mechanism by which JavaScript objects features from one another.
// It is like a single template object that all objects methods and properties from without having their own copy.
// Every object in JS has a built-in property, which is called prototype.
// arr.__proto__ (reference)
// Array.prototype (actual object)
// String.prototype

// let arr = [1, 2, 3];
// arr.sayHello = () => {
//     console.log("hello");
// }

// Array.prototype.sayHello = function() {
//   console.log("hello");
// };

// let arr = [1, 2, 3];
// let arr2 = [1, 2, 3];

// arr.sayHello();
// arr2.sayHello();


// === Factory Functions ===
// A funtion that creates objects

// function personMaker(name, age) {
//     const person = {
//         name: name,
//         age: age,
//         talk() {
//             console.log(`hi, my name is ${this.name}`);
//         },
//     };

//     return person;
// }

// let p1 = personMaker("adam", 25);
// let p2 = personMaker("eve", 25);
// Disadvantage: Creates a separate copy of talk() in memory for every object



// === New operator ===
// The new opertaor lets you create an instance of a user-defined object type or of one of the built-in object types that has a constructor function.

// Constructors - doesn't return anything & starts with capital
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }

// Person.prototype.talk = function() {
//   console.log(`hi, my name is ${this.name}`);
// };

// let p1 = new Person("adam", 25);
// let p2 = new Person("eve", 25);



// === Classes ===
// Classes are template for creating objects
// The constructor method is a special method of a class for creating and initializing an object instance of that class.
// class Person {
//     constructor(name, age) {
//          this.name = name;
//          this.age = age;
//     }
//     talk() {
//         console.log(`hi, my name is ${this.name}`);
//     }
// }

// let p1 = new Person("adam", 25);
// let p2 = new Person("eve", 25);



// === Inheritance ===
// Inheritance ia a mechanism that allows us to create new classes on the basis of already existing classes.

class Person {
    constructor(name, age) {
        console.log("Student class construtor");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`hi, my name is ${this.name}`);
     }
}

class Student extends Person {
    constructor(name, age, marks) {
        console.log("Student class construtor");
        super(name, age); // parent class constructor is called
        this.marks = marks;
    }
}

class Teacher extends Person {
    constructor(name, age, marks) {
        super(name, age);
        this.marks = marks;
    }
}

let s1 = new Student("adam", 25, 87);
