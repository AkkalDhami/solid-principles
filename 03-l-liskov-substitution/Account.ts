export interface BaseAccount {
  balance: number;
  deposit(amount: number): void;
}

export interface Account extends BaseAccount {
  withdraw(amount: number): void;
}

export class SavingsAccount implements Account {
  constructor(public balance: number) {}

  deposit(amount: number): void {
    this.ensurePositiveAmount(amount);
    this.balance += amount;
  }

  withdraw(amount: number): void {
    this.ensurePositiveAmount(amount);
    this.ensureSufficientFunds(amount);
    this.balance -= amount;
  }

  private ensurePositiveAmount(amount: number): void {
    if (amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }
  }

  private ensureSufficientFunds(amount: number): void {
    if (this.balance - amount < 0) {
      throw new Error("Insufficient funds");
    }
  }
}

export class CurrentAccount implements Account {
  constructor(public balance: number) {}

  deposit(amount: number): void {
    this.ensurePositiveAmount(amount);
    this.balance += amount;
  }

  withdraw(amount: number): void {
    this.ensurePositiveAmount(amount);
    this.ensureSufficientFunds(amount);
    this.balance -= amount;
  }

  private ensurePositiveAmount(amount: number): void {
    if (amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }
  }

  private ensureSufficientFunds(amount: number): void {
    if (this.balance - amount < 0) {
      throw new Error("Insufficient funds");
    }
  }
}

export class FixedDepositAccount implements BaseAccount {
  constructor(public balance: number) {}

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }
    this.balance += amount;
  }
}
