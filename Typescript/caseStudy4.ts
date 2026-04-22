let score: number = 67;

if(true) {
    let score: number = 90
    console.log("Inner score: " + score); 
    // Outputs: Inner score: 90
}

const COUNTRY: string = "India";
COUNTRY = "USA"; 
// This will cause an error because COUNTRY is a constant

let score:number = 80;
// This will cause an error because score has already been declared in the same scope
