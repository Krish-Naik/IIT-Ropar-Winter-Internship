type Transaction = {
  id: number;
  type: "checkout" | "return" | "cancelled" | "priority";
};

const transactions: Transaction[] = [
  { id: 1, type: "checkout" },
  { id: 2, type: "cancelled" },
  { id: 3, type: "return" },
  { id: 4, type: "priority" },
  { id: 5, type: "checkout" }
];

//1
let transactionCount = {
  checkout: 0,
  return: 0,
  priority: 0,
  cancelled: 0
};
for (let transaction of transactions) {
  transactionCount[transaction.type]++;
}

console.log(transactionCount);

//2
let index = [...transactions];
let i = 0;
while(true){
    let value = index.shift()!;
    if(value.type === "priority"){
        console.log("Processing priority transaction ID:", value.id);
        break;
    }
    console.log("Processing transaction ID:", value.id);
    i++;
}

//3
let idx = 6;
do{
    const trx = transactions[idx];
    transactions.push({id:idx, type: "checkout"});
    idx++;
}
while(idx <= 10);
console.log(transactions);


//4
const inventory: { [title: string]: number } = {
  "The Hobbit": 3,
  "1984": 5,
  "TypeScript Guide": 2
};
for(let element in inventory){
    inventory[element] = 0;
}
console.log(inventory);

//5
const visitors: string[] = ["Alice", "Bob", "Carol"];
for(let i = visitors.length - 1; i >= 0; i--){
    console.log(visitors[i]);
}
