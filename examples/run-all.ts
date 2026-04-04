import { DatabaseConnection } from '../src/creational/singleton';
import { RoadLogistics, SeaLogistics } from '../src/creational/factory-method';
import { OldPaymentSystem, PaymentAdapter } from '../src/structural/adapter';
import { ComputerFacade } from '../src/structural/facade';
import { Navigator, RoadStrategy, WalkingStrategy } from '../src/behavioral/strategy';
import { NewsAgency, Subscriber } from '../src/behavioral/observer';

console.log("=== ЗАПУСК ПАТЕРНІВ GOF ===\n");

// 1. Singleton
console.log("--- 1. Singleton ---");
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
db1.connect();
console.log(`Змінні посилаються на один об'єкт? ${db1 === db2}\n`);

// 2. Factory Method
console.log("--- 2. Factory Method ---");
const roadLogistics = new RoadLogistics();
roadLogistics.planDelivery();
const seaLogistics = new SeaLogistics();
seaLogistics.planDelivery();
console.log("");

// 3. Adapter
console.log("--- 3. Adapter ---");
const oldSys = new OldPaymentSystem();
const adapter = new PaymentAdapter(oldSys);
adapter.processPayment(500);
console.log("");

// 4. Facade
console.log("--- 4. Facade ---");
const pc = new ComputerFacade();
pc.startComputer();
console.log("");

// 5. Strategy
console.log("--- 5. Strategy ---");
const navigator = new Navigator(new RoadStrategy());
navigator.buildRoute("Київ", "Львів");
navigator.setStrategy(new WalkingStrategy());
navigator.buildRoute("Хрещатик", "Майдан");
console.log("");

// 6. Observer
console.log("--- 6. Observer ---");
const agency = new NewsAgency();
const sub1 = new Subscriber("Олег");
const sub2 = new Subscriber("Марія");
agency.subscribe(sub1);
agency.subscribe(sub2);
agency.notify("TypeScript оновився до версії 6.0!");
console.log("");