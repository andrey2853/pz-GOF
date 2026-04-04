// Інтерфейс продукту
interface Logistics {
    deliver(): void;
}

// Конкретні продукти
class Truck implements Logistics {
    deliver(): void {
        console.log("Вантажівка: Доставка по дорозі в коробках.");
    }
}

class Ship implements Logistics {
    deliver(): void {
        console.log("Корабель: Доставка морем у контейнерах.");
    }
}

// Творець (Creator)
abstract class LogisticsFactory {
    public abstract createTransport(): Logistics;

    public planDelivery(): void {
        const transport = this.createTransport();
        transport.deliver();
    }
}

// Конкретні творці
export class RoadLogistics extends LogisticsFactory {
    public createTransport(): Logistics {
        return new Truck();
    }
}

export class SeaLogistics extends LogisticsFactory {
    public createTransport(): Logistics {
        return new Ship();
    }
}