// Інтерфейс стратегії
export interface RouteStrategy {
    buildRoute(a: string, b: string): void;
}

// Конкретні стратегії
export class RoadStrategy implements RouteStrategy {
    buildRoute(a: string, b: string): void {
        console.log(`Стратегія авто: Маршрут від ${a} до ${b} дорогами.`);
    }
}

export class WalkingStrategy implements RouteStrategy {
    buildRoute(a: string, b: string): void {
        console.log(`Стратегія пішохода: Маршрут від ${a} до ${b} тротуарами.`);
    }
}

// Контекст
export class Navigator {
    private strategy: RouteStrategy;

    constructor(strategy: RouteStrategy) {
        this.strategy = strategy;
    }

    public setStrategy(strategy: RouteStrategy) {
        this.strategy = strategy;
    }

    public buildRoute(a: string, b: string) {
        this.strategy.buildRoute(a, b);
    }
}