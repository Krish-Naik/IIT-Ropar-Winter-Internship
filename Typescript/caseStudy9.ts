type CustomerID = string;

type Customer = {
    id: CustomerID;
    name: string;
    email?: string;
};
let customer: Customer = { 
    id: "C123", 
    name: "Alice" 
};

type OrderStatus = "pending" | "shipped" | "returned";

type ProcessOrder = (
  orderId: number,
  callback: (status: OrderStatus) => void
) => void;

const processOrder: ProcessOrder = (orderId, callback) => {
  console.log("Processing order:", orderId);

  callback("shipped");
};

processOrder(101, (status) => {
  console.log("Order status:", status);
});

type Container<T> = { value: T; timestamp: Date };
let customerContainer: Container<Customer> = {
  value: customer,
  timestamp: new Date()
};
console.log(customerContainer);