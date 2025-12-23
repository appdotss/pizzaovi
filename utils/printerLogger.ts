type Listener = (logs: string[]) => void;

class PrinterLogger {
  private logs: string[] = [];
  private listeners: Listener[] = [];

  log(message: string) {
    const timestamp = new Date().toLocaleTimeString();
    const formattedMessage = `[${timestamp}] ${message}`;
    this.logs.unshift(formattedMessage); // Add to beginning for newest first
    console.log(formattedMessage);
    this.notify();
  }

  getLogs() {
    return this.logs;
  }

  subscribe(listener: Listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  clear() {
    this.logs = [];
    this.notify();
  }

  private notify() {
    this.listeners.forEach((l) => l(this.logs));
  }
}

export const printerLogger = new PrinterLogger();
