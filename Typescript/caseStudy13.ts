function describePerson(name: string, age?: number): void {
    console.log(`Name: ${name}, Age: ${age ?? "Unkown"}`);
}
function calculatePrice(basePrice: number, discount: number = 0.1): number {
    return basePrice - basePrice * discount;
}

//Test Calls:
describePerson("Eve");
describePerson("Frank", 28);
console.log(calculatePrice(100));
console.log(calculatePrice(100, 0.2));