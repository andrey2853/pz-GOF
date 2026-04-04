// Стара система (несумісна)
export class OldPaymentSystem {
    public payInCash(amount: number): void {
        console.log(`Стара система: Оплата ${amount} грн готівкою.`);
    }
}

// Інтерфейс, який очікує наш новий код
interface INewPaymentProcessor {
    processPayment(amount: number): void;
}

// Адаптер
export class PaymentAdapter implements INewPaymentProcessor {
    private oldSystem: OldPaymentSystem;

    constructor(oldSystem: OldPaymentSystem) {
        this.oldSystem = oldSystem;
    }

    public processPayment(amount: number): void {
        console.log("Адаптер: перетворення виклику...");
        this.oldSystem.payInCash(amount);
    }
}