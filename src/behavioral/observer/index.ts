interface Observer {
    update(news: string): void;
}

export class NewsAgency {
    private observers: Observer[] = [];

    public subscribe(observer: Observer): void {
        this.observers.push(observer);
    }

    public unsubscribe(observer: Observer): void {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    public notify(news: string): void {
        console.log(`Агентство: Новина вийшла -> "${news}"`);
        this.observers.forEach(observer => observer.update(news));
    }
}

export class Subscriber implements Observer {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(news: string): void {
        console.log(`${this.name} отримав новину: ${news}`);
    }
}