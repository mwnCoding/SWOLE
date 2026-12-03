MAKE INVALID STATES UNREPRESENTABLE

**Where to start**
- **Richard Feldman, "Making Impossible States Impossible"** (talk, elm-conf 2016, on YouTube). This is the one I'd watch first. The examples are in Elm, but they read easily if you know TypeScript. One example is a list where exactly one item is selected, which is close to your superset problem.
- **Scott Wlaschin, "Designing with types: Making illegal states unrepresentable"** (blog post on *F# for Fun and Profit*). It's short and practical. It's also part of a "Designing with types" series that's worth reading in full.

**The origin**
- **Yaron Minsky** (Jane Street) coined the phrase in his "Effective ML" talk. He has a follow-up blog post, "Effective ML Revisited". It's useful for background, but less hands-on than the two above.

**How to do it in TypeScript**
- **TypeScript Handbook, "Narrowing"**, the section on discriminated unions. This is the main tool for the idea in TS, and the one I mentioned for unilateral sets.

**Related, for later**
- **Alexis King, "Parse, don't validate"** (blog post). It's about the same problem at the edges of your app: turning the `TextInput` string into a guaranteed-valid `number` once, so the rest of your code never has to recheck it. It ties directly to the sets/reps input question.

Watch Feldman's talk first, then reread your superset design and list which of the invalid states I listed your new version still allows.