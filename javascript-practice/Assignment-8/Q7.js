class BankAccount {
    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be greater than zero.");
        }
        this.#balance = this.#balance + amount;
        console.log("Deposited: Rs. " + amount);
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            throw new Error("Insufficient balance!");
        }
        this.#balance = this.#balance - amount;
        console.log("Withdrawn: Rs. " + amount);
    }

    getBalance() {
        return this.#balance;
    }
}

let myAccount = new BankAccount(1000);
console.log("Initial Balance: Rs. " + myAccount.getBalance());

// Valid deposit
myAccount.deposit(500);
console.log("Updated Balance: Rs. " + myAccount.getBalance());

// Valid withdrawal
try {
    myAccount.withdraw(300);
    console.log("Balance after withdrawal: Rs. " + myAccount.getBalance());
} catch (error) {
    console.log("Transaction Failed: " + error.message);
}

// Invalid withdrawal (insufficient balance)
try {
    myAccount.withdraw(2000);
} catch (error) {
    console.log("Transaction Failed: " + error.message);
}