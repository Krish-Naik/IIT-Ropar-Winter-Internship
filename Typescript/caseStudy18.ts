interface PaymentGateway {
    processPayment(amount: number): Promise<boolean>;
}
class PaymentProcessor {
    constructor(private gateway: PaymentGateway) {}

    async pay(amount: number): Promise<void> {
        const success = await this.gateway.processPayment(amount);
        if (success) {
            console.log("Payment successful!");
        } else {
            console.log("Payment failed.");
        }
    }
}
class BankTransferGateway implements PaymentGateway {
    async processPayment(amount: number): Promise<boolean> {
        console.log(`Processing payment of $${amount} via Bank Transfer.`);
        return true;
    }
}
class MockGateway implements PaymentGateway {
    async processPayment(amount: number): Promise<boolean> {
        console.log(`Mock processing payment of $${amount}.`);
        return false;
    }
}
// Example usage:
const bankGateway = new BankTransferGateway();
const mockGateway = new MockGateway();

const bankProcessor = new PaymentProcessor(bankGateway);
const mockProcessor = new PaymentProcessor(mockGateway);

bankProcessor.pay(100); // Should log successful payment
mockProcessor.pay(50);   // Should log failed payment
