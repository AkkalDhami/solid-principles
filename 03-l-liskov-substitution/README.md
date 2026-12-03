# L - Liskov Substitution Principle

> Subtypes must be substitutable for their base types without breaking the
> program.

A type follows LSP when code that depends on an abstraction can use any of its
implementations and still get behavior that matches the abstraction's contract.

## Example

Every account must support deposits, so `BaseAccount` requires `balance` and
`deposit()`. Withdrawal is modeled separately as `Account`, because a fixed
deposit account is not freely withdrawable.

| Type | Supports |
| --- | --- |
| `BaseAccount` | `balance` and `deposit()` |
| `Account` | Everything in `BaseAccount`, plus `withdraw()` |
| `SavingsAccount` | `BaseAccount` and `Account` |
| `CurrentAccount` | `BaseAccount` and `Account` |
| `FixedDepositAccount` | `BaseAccount` only |

`SavingsAccount`, `CurrentAccount`, and `FixedDepositAccount` can all be passed
to code that depends on `BaseAccount`, because they safely support deposits.
Only `SavingsAccount` and `CurrentAccount` are passed to withdrawal-specific
code, because `FixedDepositAccount` does not promise that it is withdrawable.

## The common violation

A poor design would put `withdraw()` directly on the base account type and make
`FixedDepositAccount.withdraw()` throw an error. That means it cannot safely
replace a base account wherever withdrawal is expected.

Splitting the abstractions keeps each contract honest: all account types support
deposits, while only accounts implementing `Account` support withdrawals.

## Run the example

From the repository root, run:

```bash
npx tsx 03-l-liskov-substitution/lsp.ts
```