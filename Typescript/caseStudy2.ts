//favorite fruit
let fruit: string = "Apples";
console.log("I like " + fruit);

/* This is a function 
which doubles a number */ 
function doubleNumber(num: number): number {
    return num * 2;
}

/* This is a class representing a person 
with a sayHello method */
class Person {
    sayHello(): void {
        console.log("Hello! Nice to meet you.");
    }
}

let person = new Person();
person.sayHello();