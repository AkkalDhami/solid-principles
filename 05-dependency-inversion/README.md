# D - Dependency Inversion Principle

> High-level modules should not depend on low-level modules. Both should depend
> on abstractions.

A type follows DIP when application logic depends on interfaces or contracts
rather than concrete infrastructure implementations.

## Example

The dependency inversion example separates the user workflow from its repository
implementation:

| Type | Responsibility |
| --- | --- |
| `Repository` | Defines the save contract for data storage |
| `Service` | Defines the save contract for application services |
| `UserController` | Coordinates the high-level save workflow |
| `UserService2` | Implements application logic through `Repository` |
| `UserMongoRepo` | Implements storage using MongoDB |
| `UserPostgresRepo` | Implements storage using PostgreSQL |

`UserController` depends on the `Service` abstraction, while `UserService2`
depends on the `Repository` abstraction. A concrete repository can be selected
without changing the controller or service implementation.

## The common violation

The [di-violation.ts](./di-violation.ts) example has a controller directly depend
on a concrete `UserService`, and that service directly depends on a concrete
`UserRepository`. The high-level workflow is therefore tied to specific
implementations and is harder to replace or test.

The [di.ts](./di.ts) example reverses those dependencies through abstractions,
allowing MongoDB and PostgreSQL repositories to be substituted.

## Run the example

From the repository root, run:

```bash
npx tsx 05-dependency-inversion/di.ts
```
