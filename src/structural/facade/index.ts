class CPU {
    public freeze() { console.log("CPU: Freezing..."); }
    public jump(position: number) { console.log(`CPU: Jumping to ${position}...`); }
    public execute() { console.log("CPU: Executing commands..."); }
}

class Memory {
    public load(position: number, data: string) { 
        console.log(`Memory: Loading '${data}' to ${position}...`); 
    }
}

class HardDrive {
    public read(lba: number, size: number): string { 
        return "OS Kernel"; 
    }
}

// Фасад
export class ComputerFacade {
    private cpu: CPU;
    private memory: Memory;
    private hardDrive: HardDrive;

    constructor() {
        this.cpu = new CPU();
        this.memory = new Memory();
        this.hardDrive = new HardDrive();
    }

    public startComputer(): void {
        console.log("--- Запуск комп'ютера через Фасад ---");
        this.cpu.freeze();
        const bootData = this.hardDrive.read(100, 1024);
        this.memory.load(0, bootData);
        this.cpu.jump(0);
        this.cpu.execute();
    }
}