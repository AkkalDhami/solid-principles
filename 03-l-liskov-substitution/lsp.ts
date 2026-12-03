import {
  Account,
  BaseAccount,
  CurrentAccount,
  FixedDepositAccount,
  SavingsAccount
} from "./Account";

function describeDeposit(account: BaseAccount): void {
  account.deposit(100);
  console.log(`Deposited $100. Balance: $${account.balance}`);
}

function describeWithdrawal(account: Account): void {
  account.withdraw(50);
  console.log(`Withdrew $50. Balance: $${account.balance}`);
}

const savings = new SavingsAccount(200);
const current = new CurrentAccount(300);
const fixedDeposit = new FixedDepositAccount(1_000);

// Every account can replace BaseAccount and use the deposit contract.
describeDeposit(savings);
describeDeposit(current);
describeDeposit(fixedDeposit);

// Only withdraw-capable accounts are passed to the withdrawal abstraction.
describeWithdrawal(savings);
describeWithdrawal(current);
