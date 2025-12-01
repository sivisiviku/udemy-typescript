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

// console.log(getAccountDetails([1, 2, 3]));

type Methods = {
    add: (a: number, b: number) => number;
    concat: (a: string, b: string) => string;
    isEven: (num: number) => boolean;
};

function callMethod(method: Methods['add'], ...args: Parameters<Methods['add']>): ReturnType<Methods['add']> {
    return method(...args);
}

// console.log(callMethod((a, b) => a + b, 1, 3));

// let myNumber: number = 1;
// console.log(typeof(myNumber));
// console.log(myNumber);
// let myString: string = <string><any>myNumber;
// console.log(typeof(myString));
// console.log(myString);
// let myBoolean: boolean = myString as any as boolean;
// console.log(typeof(myBoolean));
// console.log(myBoolean);

// const one = Symbol();
// const two = Symbol();
// const person = {
//     [one]: 'satu',
//     [two]: 'dua'
// }
// console.log(person[one]);

let myTuple: [string, number, boolean] = ['hello', 10, false];

enum trafficLightColors {Red='merah', Green='hijau', Yellow='kuning'};
let pleaseStop: trafficLightColors = trafficLightColors.Red;
console.log(pleaseStop);