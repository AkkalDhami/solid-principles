# I - Interface Segregation Principle

> Clients should not be forced to depend on interfaces they do not use.

A type follows ISP when interfaces are small and represent specific client
needs instead of combining unrelated capabilities.

## Example

The interface segregation example separates user lookup from email delivery:

| Type | Responsibility |
| --- | --- |
| `UserReader` | Finds a user by ID |
| `EmailSender` | Sends an email |
| `UserService` | Implements user lookup |
| `ResendEmailService` | Implements email delivery |

`UserService` depends only on user-reading behavior. `ResendEmailService`
depends only on email-sending behavior. Neither class has to implement methods
that are unrelated to its responsibility.

## The common violation

A poor design would combine unrelated operations into one large service
interface, such as user lookup, email delivery, authentication, and reporting.
Every implementation would then inherit capabilities it does not need.

Small interfaces keep dependencies focused and make implementations easier to
replace or extend independently.

## Run the example

From the repository root, run:

```bash
npx tsx 04-interface-segregation/isp.ts
```
