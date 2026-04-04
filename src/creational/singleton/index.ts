    export class DatabaseConnection {
    private static instance: DatabaseConnection;
    private connectionString: string;

    // Конструктор приватний, щоб заборонити створення через new
    private constructor() {
        this.connectionString = "MongoDB://localhost:27017/db";
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
            console.log("Singleton: Створено новий екземпляр з'єднання.");
        } else {
            console.log("Singleton: Повернуто існуючий екземпляр.");
        }
        return DatabaseConnection.instance;
    }

    public connect(): void {
        console.log(`Підключено до ${this.connectionString}`);
    }
}