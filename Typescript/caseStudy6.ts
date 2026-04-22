function processTransaction(amount: number, description: string | undefined, isCredit: boolean): void {
    if(amount < 0){
        function logError(): never {
            throw new Error("Invalid Amount Error!");
        }
        logError();
    }
    console.log(`Transaction: ${isCredit ? "Credit" : "Debit"} of $${amount}. Description: ${description ?? "No description provided."}`);
}
processTransaction(100, "Salary", true);
// processTransaction(-50, undefined, false);
// |
// |->this will throw an error
processTransaction(25, undefined, true);
// processTransaction(-20, "Gift", false);
// |
// |->this will throw an error