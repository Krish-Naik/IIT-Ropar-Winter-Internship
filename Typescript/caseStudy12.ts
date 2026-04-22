//1
function displayMember(id: number, name: string, email?: string): void {
  console.log(`ID: ${id}, Name: ${name}`);
  if (email) console.log(`Email: ${email}`);
}

displayMember(1, "John Doe");
displayMember(2, "Jane Smith", "janesmith@abc.com");

//2
function calculateFines(...fines: number[]): number {
  let total = 0;
  for (let fine of fines) total += fine;
  return total;
}
console.log("Total Fines:", calculateFines(5, 10, 2.5));

//3
function membershipFee(price: number, discountRate: number = 0.1): number {
  return price - price * discountRate;
}
console.log("Membership Fee:", membershipFee(100));
console.log("Membership Fee with custom discount:", membershipFee(100, 0.2));

//4
function greetVisitor(visitor: string, formatter: (name: string) => void): void {
  formatter(visitor);
}
const vipGreet = (name: string) => console.log(`Welcome VIP ${name}!`);

type VisitorFormatter = (name: string) => void;
let consoleGreet: VisitorFormatter = (n) => console.log(`Hello, ${n}!`);

greetVisitor("Alice", consoleGreet);
greetVisitor("Bob", vipGreet);

//5
function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));

//6
function generateReport(data: object[]): string;
function generateReport(data: object[], format: "json"): string;
function generateReport(data: any[], format?: string): string {
  if (format === "json") {
    return JSON.stringify(data, null, 2);
  }
  return data.map(item => item.toString()).join("\n");
}
const reportData = [{title: "1984"}];
console.log("Text Report:\n", generateReport(reportData));
console.log("JSON Report:\n", generateReport(reportData, "json"));
