import { Effect, pipe } from 'effect'

/** Simple greeting effect */
export const greet = (name: string) =>
  Effect.gen(function* () {
    yield* Effect.log(`Hello, ${name}!`)
    return `Greeted ${name}`
  }).pipe(Effect.withSpan('greet'))

/** Add two numbers with logging */
export const add = (a: number, b: number) =>
  pipe(
    Effect.succeed(a + b),
    Effect.tap((result) => Effect.log(`${a} + ${b} = ${result}`)),
    Effect.withSpan('add'),
  )
