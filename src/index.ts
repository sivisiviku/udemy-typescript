interface personDetails {
    name: string;
    accountNumber: number;
    balance: number;
}

class BankAccount {
    protected accountNumber: number;
    protected balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
    }

    withdraw(amount: number): void {
        this.balance -= amount;
    } 
}

class Person extends BankAccount {
    private name: string;

    constructor(name: string, accountNumber: number, balance: number) {
        super(accountNumber, balance);
        this.name = name;
    }

    getDetails(): personDetails {
        return {
            name: this.name,
            accountNumber: this.accountNumber,
            balance: this.balance
        }
    }
}

const alexa = new Person('Alexa', 123456, 10000);
// console.log(alexa.getDetails());

enum tax {
    grade1 = 0.01,
    grade2 = 0.03,
    grade3 = 0.05
}

// console.log(tax.grade1);

const personTaxGrade: tax = 0.03;

// console.log(personTaxGrade);

function getAccountDetails<T>(accountNumbers: T[]): T[] {
    return accountNumbers;
}

console.log(getAccountDetails([1, 2, 3]));