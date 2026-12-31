# Reading guide

**Knowledge can be collected quickly. Understanding grows through reflection, experimentation and discovery.**

Pick one [essential statement](./statements.md), predict what a small workflow will do and check your prediction against an example. That is the teaching method we call [Intuition → Specification → Verification](./index.md#intuition-specification-verification).

## When does an old search become obsolete?

Suppose a view waits for 300 ms of quiet before starting a search. A new accepted query replaces the previous search. One view is connected throughout the experiment, with no sharing. Each search returns one result and completes.

| Time | Event |
| ---: | --- |
| 0 ms | The user types `Rx`. |
| 300 ms | The search for `Rx` starts. |
| 400 ms | The user changes the query to `RxJS`. |
| 500 ms | The result for `Rx` arrives. |
| 700 ms | The query `RxJS` passes the quiet period. |

Will the view receive the result for `Rx` at 500 ms?

::: details Check your prediction
**Yes.** In `debounceTime(300)` followed by `switchMap(search)`, the first operator waits for silence. The second can only replace a search when it receives the next accepted query. At 500 ms it still listens to the first search.

If the first search were still running at 700 ms, `switchMap` would unsubscribe from it. Whether the underlying request also stops depends on the adapter’s [physical cancellation](./index.md#physical-cancellation) support.
:::

Change one requirement. Every keystroke should immediately invalidate the previous search. Which step now needs to see the raw input? Compare [TIM.Quiet](./index.md#tim-quiet-wait-for-quietness) with [CON.Latest](./index.md#con-latest-replace-with-latest) and revisit [the Live Search example](https://github.com/hansschenker/rxjs-cse/blob/main/examples/live-search.md).

## Did the previous search stop?

[Essential Statement 211](./statements.md#statement-211) connects a business rule to the evidence needed to check it. This time, **start each search immediately**. A starts at 10 ms. B replaces it at 20 ms. The display shows B at 40 ms. A would have answered at 70 ms.

If the display stays silent at 70 ms, do we know that A was disconnected?

::: details Check your prediction
No. A filter could hide A’s reply while the search keeps running. Check that A’s connection ends at 20 ms as well as checking the display at 70 ms. To establish that the server stopped working, we would need separate evidence from the search adapter.
:::

Follow the [acceptance demonstration](https://github.com/hansschenker/rxjs-cse/blob/fd48d7be383382d8aa6f25c8986513c9740ff0a5/GOAL.md#acceptance-demonstration) from the original requirement to the expected results.

## When may message 43 appear?

[Essential Statement 212](./statements.md#statement-212) follows a simulated WhatsApp-style chat with 100 unique messages per run. Message 43 arrives at 50 ms. The first group message appears at 51 ms. Messages 41 and 42 are due at 52 and 53 ms.

If the display shows 43 just once at 51 ms, has it passed the test?

::: details Check your prediction
**No.** At 51 ms, messages 41 and 42 are still missing. At 53 ms the display must show 42, then 43. The group chat can continue while the direct chat waits. Counting 100 distinct messages at the end would miss this mistake. Check each message’s position and display time as well.
:::

Compare your prediction with [Advanced Acceptance Test 01 — Reactive Messaging](https://github.com/hansschenker/rxjs-cse/blob/main/acceptance/AAT-01.md).

## Who sees the next group message?

[Essential Statement 213](./statements.md#statement-213) asks how [reactive architecture](./index.md#reactive-architecture) affects what each reader sees. Ayşe and Cem both see the first group message at 51 ms. At 52 ms, Ayşe’s history request fails. Who sees the second group message at 72 ms?

::: details Compare two ways to handle the failure
**Only Cem** sees it if the error reaches `merge`. Ayşe’s inbox disconnects from both history and the live feed. Cem has his own connection to the shared feed.

**Both readers** see it if Ayşe’s inbox handles the failure inside the history Branch and retries just that request. Her live connection stays open. The group message arrives on time even while her direct chat waits.
:::

## What changes when the phone remembers message 42?

For [Essential Statement 214](./statements.md#statement-214), return to the run where history succeeds. A local cache now supplies 42 at 49 ms. Live message 43 arrives at 50 ms. History supplies 41 at 52 ms and repeats 42 and 43 at 53 and 54 ms. When can Ayşe read all three?

::: details Check your prediction
**At 52 ms.** The arrival of 41 closes the gap. The inbox releases 41, 42 and 43 in order and ignores the two later copies. Ayşe sees 100 unique messages across 102 arrivals.

The cache uses the same IDs and positions as the other sources. That lets us add an input without changing the ordering rule. Ayşe reads 43 one millisecond earlier, and the developers have a concrete example of extensibility.
:::

Compare the [three levels of reactive values](./index.md#structure-of-reactive-values) with the [CF-30 experiments](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-30.md). Which run tests recovery? What evidence would you need to show that the system can adapt its capacity as traffic rises and falls?

## Making behavior explicit in operator names

You already know `merge`, `map` and `All`. What can you predict when you see them together in [`mergeMapAll`](./index.md#mergemapall), our proposed teaching name for `mergeMap`?

A traveller types **Ber**, then **Bern**. Both searches run. Bern arrives first. Can Berlin still appear?

::: details Check your prediction
**Yes.** `Map` describes a search Branch for each query. `Merge` lets the two Branches overlap, so the second query leaves the first search active. `All` tells us that the observer receives the replies in a single sequence.

Read [Essential Statement 209](./statements.md#statement-209), then [follow the two lookups on a clock](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/04-first-principles.md#where-did-all-go-in-mergemap). What changes if you replace `mergeMap` with `switchMap`?
:::

[Essential Statement 210](./statements.md#statement-210) offers a way to read a new name. Start with the [Behavioral Root](./index.md#practical-rxjs-operator-naming-scheme). Keep `take` fixed and compare the proposals `takeCount(2)` and `takeLastCount(2)`. If a source sends A, B and C and stays open, which observer has received anything?

::: details Check your prediction
In RxJS, `take(2)` delivers A and B, completes and closes its connection. The observer using `takeLast(2)` is still waiting. Normal completion would release B and C. Disconnecting first would discard them.
:::

[Explore all nine lessons on behavioral roots](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/naming-lessons.md#behavioral-roots), then try the [Naming Test](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/practical-naming.md#naming-test). The test keeps the familiar spelling `mergeMap`. Reading it aloud as `mergeMapAll` makes the flattening step audible.

## Can the display forget a return?

[Essential Statement 216](./statements.md#statement-216) connects Richard Bird’s theory of lists with the [Algebra of Reactive Computation](./index.md#algebra-of-reactive-computation). Two bike stations report their changes. Station A sends +3, −4. Station B sends +3, −4, +2. Both display −4 as their largest fall so far.

Five bikes leave each station. Will both displays still agree?

::: details Check your prediction
**No.** At A, the new departure extends a fall of four to a fall of nine. At B, two bikes came back, so the same departure extends a fall of two to a fall of seven. The old record hid the difference.

[Follow the derivation in ALG-09](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/6d7a943879fdb596ac586a963d27cd34184a8a95/chapters/ALG-09.md#deriving-the-minimum-segment-sum). The first `scan` keeps the smallest sum ending here. The second keeps the record across all endings. What changes if the second operator is a seeded `reduce` and we omit the opening `startWith(0)`?
:::

## Can one operator teach us four more?

[Statement 217](./statements.md#statement-217) asks us to look for relationships. With `reduce`, imagine a reader who updates a private note after every reading and shows it at closing. The sensor sends 4, 2 and 7. How could you use that note to implement `count`, `min`, `max` or `toArray`?

::: details Check your prediction
The counter starts at 0 and reaches 3. The smallest and largest readings start with 4 and finish at 2 and 7. The collector starts with an empty array and finishes with [4, 2, 7].

On an empty day only the counter and collector have answers. They deliver 0 and an empty array. Both selectors simply complete. [Statement 218](./statements.md#statement-218) links this exercise to [the implementation table](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#1-the-algebra-already-implemented-in-rxjs).
:::

[Statement 219](./statements.md#statement-219) takes us back to Bird. The station opens with eight bikes and reports no changes. What does `scan(add, 8)` followed by `last()` deliver at closing?

::: details Check your prediction
An `EmptyError`. The seed was never displayed. Place `startWith(8)` between `scan` and `last` to include the opening state. Putting it before `scan` would add eight more bikes. [Test the seeded reduction law](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#4-the-seeded-reduction-law).
:::

## Can you choose an operator without seeing its name?

[Statement 220](./statements.md#statement-220) suggests starting with a theme. A station opens with eight bikes. Changes of +3, −2 and +1 arrive at 10, 20 and 30 ms. The dispatcher wants every update. The accountant wants one report at 40 ms when the station closes.

What has each reader seen at 35 ms? Before naming an operator, identify the [strategy](./index.md#strategy-before-implementation), [policy](./index.md#policy) and [parameters](./index.md#parameterization).

::: details Check your prediction
The theme is **State**. Both readers accumulate changes by addition, starting at eight. The dispatcher has received 11, 9 and 10. The accountant has received nothing yet. The delivery policy changes. The dispatcher uses `scan(add, 8)` and the accountant uses `reduce(add, 8)`.

[Statement 221](./statements.md#statement-221) connects the idea to its implementation. Change the closing time, keep the reader connected and predict when the accountant receives 10.
:::

[Statement 222](./statements.md#statement-222) invites you to try the same method with another theme. Use [Lesson 9](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#the-teaching-hierarchy) to ask which search may answer when two requests compete. Find the question in [the 21 Main Themes](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#21-main-themes) before looking up the operator.

## What happens when a hundred readers retry together?

[Statement 223](./statements.md#statement-223) connects three levels of composition. Start with [Odersky’s counter](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#from-a-button-to-a-sequence-of-counts). Which function counts a press? What lets a second view join after the first press and still announce the third?

Now apply [Statement 224](./statements.md#statement-224) to [the 100-reader experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#the-100-reader-experiment). All history requests fail at 52 ms. Each reader retries once. Ten readers wait 25 ms, ten wait 26 ms and so on through 34 ms. Predict the busiest millisecond and the time of the last direct reply. D43 becomes readable four milliseconds after each retry starts.

<details>
<summary>Check the two predictions</summary>

Ten retries start in each millisecond from 77 through 86. The last D43 appears at 90 ms. Every live group message G2 still appears at 72 ms. Starting all 100 retries at 77 ms instead would bring the last D43 forward to 81 ms in this simulation.

</details>

[Statement 225](./statements.md#statement-225) asks us to consider what keeps a system responsive. Our experiment changes the demand on the service and holds the reply time fixed. What would you measure on the server to show that it added capacity as traffic rose and released it as traffic fell?

## Can a lookup finish before its Branch connects?

In the [Earthquakes experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/21434707b3c1173cab3e621bf0cf56e3d9e4605a/lessons/earthquakes.md), report A arrives at 0 ms. Its country lookup takes 300 ms. B arrives at 100 ms and takes 50 ms. Use [Statement 226](./statements.md#statement-226) to predict when B starts and when it reaches the reader. Keep `concatAll` in both runs.

<details>
<summary>Compare two ways to create the same Branch</summary>

When each report starts its lookup immediately, B finishes at 150 ms. Its completed answer waits until A finishes at 300 ms. A appears first, followed by B at the same instant. When the [source](./index.md#source-creation) waits for a [connection](./index.md#connection), B starts at 300 ms and reaches the reader at 350 ms.

Close the reader at 120 ms instead. The service finishes both jobs in the first run and only A in the second. Neither run displays a reply. Which observation would reveal the difference if the service charged for each job it started?

</details>

Follow the [two Scala repositories](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/21434707b3c1173cab3e621bf0cf56e3d9e4605a/lessons/earthquakes.md#two-scala-repositories) and try the [third-report assignment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/21434707b3c1173cab3e621bf0cf56e3d9e4605a/lessons/earthquakes.md#assignment-for-a-third-report) to check the same [flattening policy](./index.md#flattening-policy) with a longer queue.

## How much difference can one millisecond make?

[Statement 227](./statements.md#statement-227) asks us to change one condition. In the [100-reader assignment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/672e4e1c81c83501cd4bc81d7d54eb1d38540495/assignments/100-readers.md), the earliest retry starts at 77 ms. A reply becomes readable four milliseconds after its retry starts. At most 20 readers may retry in any one millisecond.

All 100 readers must see the reply by 85 ms. What changes if the deadline moves to 84 ms?

<details>
<summary>Count the available start times</summary>

At 85 ms, the last acceptable start is 81 ms. Start 20 readers at each of 77, 78, 79, 80 and 81 ms. With the earlier deadline, the last group would arrive late. Only 80 readers can meet it under these conditions. The live group message still arrives for everyone at 72 ms.

</details>

[Follow the five chapters](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/672e4e1c81c83501cd4bc81d7d54eb1d38540495/lessons/principles.md) from the counter’s first decision through transformation, concurrency, communication and lifecycle. For each prediction, identify the [observation that would disprove it](./index.md#verification-obligation).

## Will the sea urchin fit?

[Statement 228](./statements.md#statement-228) connects two ways of composing descriptions. Pict lets us turn a fish and a tank into a single picture. RxJS lets us turn a sequence of playback commands into a sequence of moments at which to draw it.

Open [Replacement in the RxJS Animation Lab](https://netxpert.ch/rxjs-animations/#replacement) and press **Reset**. A 144 × 72 fish has 20 units of water on each side. A 196 × 196 sea urchin will replace it. Predict the final dimensions of each tank, then press **Play**.

<details>
<summary>Check the two measurements</summary>

The left tank keeps its original measurements, 184 × 112. The right tank remembers how its dimensions depend on its occupant. It adds 40 to the new width and height, giving 236 × 236. Drag the slider backwards. The same moment determines the size of the animal and the glass around it.

</details>

Read [how the picture is rebuilt](https://github.com/hansschenker/rxjs-animations/blob/503d50ffdd140a368437c0813fcb4e7b678180af/docs/pict-and-rxjs.md) or return to [composition](./index.md#composition).

## Does one search justify a receipt?

[Statement 229](./statements.md#statement-229) describes RxJS as a language for reactive computation. [Statement 230](./statements.md#statement-230) shows how we can extend its vocabulary. With `pipe(map(trim), filter(longEnough), take(2))` we define a reusable operator. With `edits$.pipe(firstTwoMatches, toArray())` we apply it to one keyboard and describe a report.

[Statement 231](./statements.md#statement-231) starts with the intention. Imagine two readers at the same ticket desk. The clerk accepts a short receipt at closing time. The auditor needs a full one. We can describe each [business scenario](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#from-rxjs-to-the-language-of-a-business) using the words of the people who work there.

```ts
const desk$ = edits$.pipe(usefulStationSearches, receiptForUpTo(2))
const audit$ = edits$.pipe(usefulStationSearches, receiptForExactly(2))
```

At 0 ms someone types B. At 40 ms they type Be. Only the second search qualifies. What happens if the keyboard feed completes at 70 ms? What changes if both readers cancel at 70 ms instead?

<details>
<summary>Compare closing time with leaving early</summary>

On completion the clerk receives a receipt showing Be. The auditor receives none. Both readers see completion. On cancellation neither receives a receipt or a completion notification. The difference is who closed the connection and how.

</details>

[Read the business rules](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/labs/dsl/ticket-desk.mts) · [Run the experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/labs/dsl/README.md) · [Compare the two levels of composition](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#specification--two-levels-of-composition)

## Which commands must wait for one another?

[Statement 232](./statements.md#statement-232) asks where an operator acts. [Statement 233](./statements.md#statement-233) asks which commands compete there. Try both questions with the saved stations in [CF-31](https://github.com/hansschenker/rxjs-cf/blob/6d00d3510639b776df4fd953dabe6a1a630842b2/docs/CF-31.md).

Each write starts on connection, takes 100 ms, then replies and completes. A save adds or replaces a label. At 0 ms the traveller saves Bern as **Work**, at 10 ms as **Office**, and at 20 ms removes Bern. At 30 ms they save Basel as **Gym**.

Give saves one queue and removals another. Which stations, if any, are on screen at 150 ms? What changes at 200 ms?

::: details Follow the replies
At 100 ms the first save shows Bern as **Work** and the waiting save starts. The removal had its own queue, so it started at 20 ms and removed Bern at 120 ms. At 150 ms the list is empty. At 200 ms the second save restores Bern as **Office**.
:::

Apply [Statement 234](./statements.md#statement-234) by keeping the traveller’s actions and timing fixed. Try a single queue, then a queue per station. Both leave Basel as the only saved station. Predict when its write starts in each run, then [check the start times](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/067cf6ce3da74f5efd93646649eadaf642dc095a/chapters/saved-stations.md#verification).

## Can a saved answer change after the game ends?

[Statement 235](./statements.md#statement-235) asks us to separate a calculation from its timing. Give Anna the numbers 3, 5 and 15 in a single burst, then one per second. [Statement 237](./statements.md#statement-237) helps us name the two jobs. The FizzBuzz function decides what each number means. `map` applies it as the numbers arrive.

Now let `scan` keep a history. Anna saves the first array she receives. After her game ends, Ben subscribes to the same description and plays the same three rounds. Each reader sees history lengths of 1, 2 and 3. **How many answers are in Anna’s first array now?**

::: details Compare the three histories
With one array for both games, Ben sees 4, 5 and 6. We can rule that version out. A fresh array per subscription lets each reader start at 1, but appending in place leaves three answers in Anna’s first array. Returning a new array on every update leaves just one, **Fizz**. The lengths at delivery alone cannot tell these last two versions apart.
:::

Use [Statement 236](./statements.md#statement-236) to check two promises separately. Does Ben start fresh? Does Anna keep her original result? Work through the [ten rules and three experiments](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/8e6618c55d1a3eb95bb4bf1a954114856d81a9d7/lessons/06-functional-reactive-programming.md) and [compare the recorded results](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/28caf83560fbb9435ec9afa7d45f7639244abc75/chapters/fizz-buzz.md#verification--ask-twice).

## Can two queries produce three display updates?

The station team wants the first two queries starting with **Ber**. Try [Statement 238](./statements.md#statement-238) by passing `startingWith('Ber')` to `stationQueries`. For [Statement 239](./statements.md#statement-239), look for two kinds of composition. Standalone `pipe` combines the query rule and `take(2)` into one operator. Then `combineLatest` pairs each query with a language and updates the pair whenever either source changes.

Connect one display with German selected. Ber arrives at 90 ms and Bern at 230 ms. The traveller switches to French at 240 ms. **Which connection did the second query close?**

Only the query connection closed. The language connection stayed open, so the display pairs Bern with French. [Follow the three pairs](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/acbe8b7a7bb88cf9eb828fd2b87b25c65e7b5370/chapters/02-linq.md#is-a-combinator-always-a-higher-order-function), then move `take(2)` after `combineLatest`. What does the limit count now?

[Statement 240](./statements.md#statement-240) connects this experiment to an embedded DSL. In the [course lesson](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/70b40c3658b2dbb5b384a4512514764e4ba9d865/lessons/higher-order-functions-and-combinators.md), find the words the station team supplied and the operations RxJS already provided.

## Which decision can the next input change?

Return to [the first search in this guide](#when-does-an-old-search-become-obsolete). Use [Statement 241](./statements.md#statement-241) to explain the rule before naming an operator. This time every edit immediately invalidates the old search. The next lookup still needs 300 ms of quiet.

[Statement 242](./statements.md#statement-242) asks us to derive the workflow. An edit arrives at 400 ms. Can the earlier reply reach the display at 500 ms? When may the next lookup start?

::: details Check your prediction
The edit closes the old connection at 400 ms. The reply due at 500 ms cannot reach this display. If no further edit arrives, the next lookup starts at 700 ms. The [book chapter](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/b614181061773584275b52498db3206dc9aaa1cf/chapters/our-third-step.md) shows why the wait belongs inside the Branch that each edit replaces.
:::

Try [Statement 243](./statements.md#statement-243) with [the Snake exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/833b2731b4bab5af9491ffc1578abfa5b33fd33d/lessons/our-third-step.md). A snake moves right. The player presses **Up**, then **Left**, before the clock ticks. If the first legal turn reserves the next move, which way will it move on the next two ticks? Move the second key between those ticks and predict both moves again.

## Can a lookup fail after showing two bikes?

At 0 ms, the board starts a lookup for Bern. At 10 ms it shows **two bikes** from a cache. At 30 ms the refresh fails. Could a single Scala Future or JavaScript Promise first succeed with that count and then fail?

[Statement 244](./statements.md#statement-244) concerns a single outcome. Once a Future succeeds or a Promise fulfills, a later failure needs a separate way to reach the reader. [Statement 245](./statements.md#statement-245) lets us describe [both events in one Observable subscription](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/f5a751e3079cb29b9d42b243103d017e6f5c103b/chapters/frp-principles.md#latency-failure-and-multiplicity). The error ends that sequence. The reader has already received the count.

Now select Basel at 15 ms. Each lookup starts on connection and has one reader. The two selections give us a choice because the first lookup is still active. Use [Statement 246](./statements.md#statement-246) to predict whether Bern’s error can still reach the board. [Try the course exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/f3910523cc2b3e975e20c61b053375602cf1a6d7/lessons/future-promise-observable.md#latency-failure-and-multiplicity) with `switchMap`, then `concatMap`. Switching closes Bern’s connection at 15 ms. Queuing keeps Bern active, so an unhandled error at 30 ms ends the workflow before Basel starts.

## Did the board need a second lookup?

Bern reports three bikes or times out at 10 ms. Each additional lookup takes 20 ms. In [the course exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/0bd980b6113bfe6e5d5d8d82433ed0738ac8a8ce/lessons/future-promise-observable.md#the-symmetry-of-success-and-failure), four separate runs end with two bikes. Predict which runs open another connection.

| What the function returns | Bern reports three bikes | Bern times out |
| --- | --- | --- |
| [A value](./statements.md#statement-247) | `map` subtracts one known reservation | `recover` supplies the cached count of two |
| [Another Future](./statements.md#statement-248) | `flatMap` checks reservations before reporting availability | `recoverWith` starts a backup lookup |

Read the Scala Future table by row. The first row gives two bikes at 10 ms, the second at 30 ms. **Could the clock tell you whether Bern timed out?** Either column can produce either time. The recovery functions here match a timeout. Other failures pass through.

[Statement 249](./statements.md#statement-249) gives us the same two questions for RxJS. Which outcome calls our function? What does it return?

[Follow the RxJS example in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/7bdb70a011c4f26a18a80e6821fe02d9d69a15e5/chapters/frp-principles.md#the-symmetry-of-success-and-failure). A `catchError` handler can return `of(2)` or a backup Observable. Both replace the failed sequence. Only the backup needs another lookup in this example.

## Did both readers hear the ending?

A station board and a phone receive Bern. Someone switches the board off. The phone receives Basel, then the feed fails. Both connections are now closed.

| Question | Where to look | What the experiment shows |
| --- | --- | --- |
| How did the readers connect? | [250 · Observable](./statements.md#statement-250) | Two calls to `subscribe` connect two readers to one live feed. |
| What did each reader receive? | [251 · Observer](./statements.md#statement-251) | Only the phone receives Basel and the error. |
| How did the board leave? | [252 · Subscription](./statements.md#statement-252) | The board calls `unsubscribe()`. It receives no completion. |

[Try the other ending](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md#rxjs-experiment). This time the phone receives completion. The final `closed` flags are identical in both runs. To explain the difference, compare the notifications each reader recorded.

## Can you predict a fourth name?

Cover the fourth cell in the [book exercise](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/51e49b15c76e7969723d067277786966d33f229c/chapters/composable-behaviors.md#can-you-predict-the-missing-name). Given `mergeAll`, `mergeMapAll` and `switchAll`, what would you call the policy that projects a query and follows only its latest Branch?

| Ask the reader | Essential Statement | What to check |
| --- | --- | --- |
| What disappears if we drop `All`? | [253 · Make the behaviors explicit](./statements.md#statement-253) | The name stops saying that replies from Branches reach one sequence. |
| Which part carries over from `mergeMapAll`? | [254 · Reuse familiar behaviors](./statements.md#statement-254) | Keep `MapAll`. Change the policy that decides whether Ber may still reply. |
| What happens at 100 ms? | [255 · Compose the name](./statements.md#statement-255) | The teaching name is `switchMapAll`. RxJS `switchMap` disconnects Ber before projecting Bern. |

[Run the course experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/829c252d507db0a1a788d12ca402174b7a9d18fa/lessons/composable-behaviors.md#verification) or compare the [original and proposed names](https://github.com/hansschenker/rxjs-composable-behaviors/blob/fe91b513f2f8a19c99d6d076c9dcc4b4c8c96791/operator-names.md).

## Read the operator table in both directions

| Direction | Essential Statement | Try it |
| --- | --- | --- |
| Learning | [256 · Read a name as a specification](./statements.md#statement-256) | [Start with `withLatestFrom`](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/5df22ff9f359d382fd212965b9e958ecb7654468/chapters/composable-behaviors.md#one-table-two-directions). Cover **Behavior**. Which input can trigger a new pair? |
| Construction | [257 · Derive the operator](./statements.md#statement-257) | [Start with a display requirement](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/79cb72592afd9dd63800f6748ac7d3017d167235/lessons/composable-behaviors.md#read-the-table-in-both-directions). Change one part of the teaching name, then look up the RxJS call. |

Both displays finish with Basel in French. Check the moment when only the language changes. That is when the two policies give different answers.

## Rediscovering insights

[Statement 258](./statements.md#statement-258) suggests a way to test an index. You remember that a save in Basel started at 30 ms in one run and 300 ms in another. You have forgotten the operator and the repository.

[Search RxJS Artifacts for Basel](https://netxpert.ch/rxjs-artifacts/#q=Basel). Open **Queue scope**. Which commands had to wait for Bern in each run? Bookmark the search to return to the comparison.

## Tables and structured data

[Statement 259](./statements.md#statement-259) connects a comparison you can see with a relationship a program can follow.

The search for **Ber** is still running when **Bern** arrives. Only results for the latest query should reach the display. Which row in the [Flatten policy table](https://netxpert.ch/rxjs-artifacts/#q=family+policy+parameterization) describes that choice?

In the [operator lookup](https://github.com/hansschenker/rxjs-artifacts/blob/main/data/operators.csv), the `switchMap` row connects the knowledge unit `operator.switchMap` to the strategy `CON.Latest`. [Follow that decision](https://github.com/hansschenker/rxjs-artifacts/blob/42d4306a532c7d55e35248da54285b492ec2840a/data/README.md#follow-a-decision) to see why closing the previous Branch may still leave work running at the source.

## Dependent Generators and Higher-Order Observables

[Statement 260](./statements.md#statement-260) asks where the earlier value changes the next computation. In [the three-day trip](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/0777d790403b9a7512aac5e94d1f53ad8de08ff2/chapters/dependent-generators.md), a departure on day 2 leaves only days 2 and 3 for the return.

[Statement 261](./statements.md#statement-261) separates the three Branch descriptions from the policy that connects to them. [Statement 262](./statements.md#statement-262) adds time to the list example. [Try the course worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6292dbb965a9581399de3d42f9cdb6a014aec2d4/lessons/dependent-generators.md#worksheet) and leave at 18 ms. Both readers saw one pair. Which workflow had already prepared a second row?

## What happens to a tick while paused?

A counter starts paused at zero. It receives `tick`, `toggle`, `tick`. Predict the display after each action, then [run the course experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6b8508737f45e44327361498896e5743f3720e67/lessons/pattern-matching.md).

| Question | Essential Statement | Check your prediction |
| --- | --- | --- |
| Why do the two ticks have different effects? | [263 · Read the rule](./statements.md#statement-263) | The first tick leaves the counter at zero. The second arrives while the counter is running and raises the count to one. |
| What if you add `reset` to the action type? | [264 · Check the table](./statements.md#statement-264) | With no catch-all, `.exhaustive()` flags two missing cases. Decide what `reset` does in each mode. |
| Does pausing disconnect the clock? | [265 · Follow the actions](./statements.md#statement-265) | While a reader remains, the counter stays connected to the clock. The reducer returns the same model for a paused tick, so `distinctUntilChanged()` suppresses the repeat. |

[Read the transition table in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/55b7edaa9067687796caaf6a73421eac38ec3640/chapters/pattern-matching.md). Try changing the increment to two. The table still covers every case. Which prediction would now fail?

## From FP101x to RxJS

In [Erik Meijer’s membership exercise](https://github.com/hansschenker/functional-programming-101-erik-meijer/blob/c4711faf0b3101cb9b275e92416a486a3c5d4725/lessons/013/README.md#three-recursive-exercises), a single match establishes presence. Now imagine a gate that opens on a match and an auditor who must certify a completed scan. Both see ticket 2 at 3 ms.

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [266 · Composition](./statements.md#statement-266) | [Compare the two pipelines](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/dd1736dae6a51f39dd55f86c90f2d2aea774e93a/chapters/fp101.md#read-the-operators-after-making-the-prediction). | Both use the same predicate. Only the search releases its answer immediately. |
| [267 · Termination](./statements.md#statement-267) | [Fail the scanner at 6 ms](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/82c14f5448b67ba8f759116e2ff5b6c41a8cf3e4/lessons/fp101.md#worksheet). | The gate has already received `true` and closed. The auditor receives an error. Cancelling a pending subscription instead closes it silently. |
| [268 · Verification](./statements.md#statement-268) | [Change the target to ticket 1](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/82c14f5448b67ba8f759116e2ff5b6c41a8cf3e4/lessons/fp101.md#verification--change-one-card). | It arrives at 7 ms on a successful run. Check the output and the subscription window under all three endings. |

The statements express our interpretation of FP101x for the RxJS project. The ticket example and the virtual clock are our additions.

## Fold as Abstracted Recursion and Function Composition

Give two readers the same cards, `+1` followed by `×2`. One reader keeps a number. The other keeps a rule that can be used with any starting number.

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [269 · Structural recursion](./statements.md#statement-269) | [Turn a sum into a product](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/cf20cdbe0d4fbe8b59b99bb29b40d00080ef1bbe/chapters/fold-composition.md#the-recursion-we-can-reuse). | Change the empty answer and the combining operation. The recursive call still follows the tail. |
| [270 · Supplied operations](./statements.md#statement-270) | [Predict four readers’ answers](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e25a97f70ef618c6679ea19550b70aafb4eb28ba/lessons/fold-composition.md#worksheet). | Starting at 3 gives 8 or 7. The update determines the result. Choosing `scan` or `reduce` determines when the reader sees it. |
| [271 · Function composition](./statements.md#statement-271) | [Build a rule for a second player](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e25a97f70ef618c6679ea19550b70aafb4eb28ba/lessons/fold-composition.md#verification--change-one-decision). | The same function works on 3 and 10. Placing each new rule after the previous work changes the pair of answers from `[7,21]` to `[8,22]`. |

The examples extend our study of [Haskell list folds](https://github.com/hansschenker/functional-programming-101-erik-meijer/blob/82a6c27e2589b9617297ed55cfc676b26104b975/lessons/015/README.md) and [function composition](https://github.com/hansschenker/functional-programming-101-erik-meijer/blob/82a6c27e2589b9617297ed55cfc676b26104b975/lessons/016/README.md) to RxJS 7.8.2.

## Fold — Abstracted Recursion

Start at 0 and add each value in order, from 1 through 5. Pause after 5, before completion. What can each reader see?

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [272 · Recursion](./statements.md#statement-272) | [Write the list using `(:)` and `[]`](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/c15ed12d97b20426d9b66d658250a12cf6e802c3/chapters/fold-abstracted-recursion.md). | Replace every `(:)` with `(+)` and `[]` with `0`. The nested additions give 15. |
| [273 · Running state](./statements.md#statement-273) | [Compare `scan` with `reduce`](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a4493df9d08407ae9bb5226deb2cbec98f289993/lessons/fold-abstracted-recursion.md). | `scan` has emitted 1, 3, 6, 10 and 15. `reduce` has calculated 15 but waits for completion to emit it. Cancelling now leaves that reader without a total. |
| [274 · State over time](./statements.md#statement-274) | Restart with `scan(add, 0), startWith(0)`. | The reader sees 0 before the first input. Each new value updates the previous total. The seed alone would keep that initial 0 internal. |

## Curried RxJS OperatorFunctions

You know how to add a deposit today. You will learn the opening balance tomorrow. How much of the pipeline can you prepare now?

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [275 · Operator](./statements.md#statement-275) | [Name the next input](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/92696cb7c2a67e5b5764426ed58f8988cf269d12/chapters/curried-operator-functions.md) after `stagedScan(sum)` and after `stagedScan(sum)(10)`. | The first function expects a seed. The second expects a source and is ready for `pipe`. |
| [276 · Currying](./statements.md#statement-276) | Save `const totalsFrom = stagedScan(sum)`. Apply `totalsFrom(10)` and `scan(sum, 10)` separately to deposits 1, 2, 3. | Both yield 11, 13, 16. Keep the partial function and try another opening balance. |
| [277 · Shared execution](./statements.md#statement-277) | [Let B arrive at 2 ms](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6562d0d99b82dd0e71c6c0b0da94f36aed87524c/lessons/curried-operator-functions.md#worksheet). Move `take(2)` from after `share()` to before it. | B first receives b and c, then only b in the second run. The connection closes at 5 ms and 3 ms respectively. |

## Configuration Composition and Operator Composition

Two station displays need the latest count. Both close at 6 ms. How can you tell whether the source stopped working?

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [278 · Configuration composition](./statements.md#statement-278) | [Compare one configured `shareReplay` with two chained calls](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/630d2111f5423aa10bbad26d2a70d51337416a4f/chapters/configuration-composition.md). | At 4 ms B receives b from the single buffer. The second buffer in the chain has kept both a and b. |
| [279 · Currying](./statements.md#statement-279) | [Fix the lifetime first](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/da052f0dd5175c8bc96f51ca122045ab37eddc96/lessons/configuration-composition.md#worksheet) with `shareReplayWith(true)`. Choose a capacity of one or ten later. | Reusing a policy leaves each separately applied operator with its own sharing state. |
| [280 · Behavior equation](./statements.md#statement-280) | Limit both buffers to one and compare the upstream logs. | Both designs give B the same b and c. The original source disconnects at 6 ms with one configured operator and at 9 ms with the chain. |

## Functional RxJS Programming

[Follow the five levels of construction](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2708289ef55d45625a68c3560601f71e5f03acce/chapters/functional-rxjs-programming.md#specification--five-levels-of-construction). A pure rule interprets one action. Configuration functions and curried factories let us name a policy. Then a pipeline combines the resulting operators into a workflow.

| Essential Statement | Try it | What to check |
| --- | --- | --- |
| [281 · Abstraction](./statements.md#statement-281) | Apply `leave, enter, enter` to a count starting at zero. Then build the state stream. | The rule prevents negative counts. The state operator shows the initial zero. Suppressing adjacent repeats gives 0, 1, 2. |
| [282 · Semantic naming](./statements.md#statement-282) | [Compare the two replay names](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2708289ef55d45625a68c3560601f71e5f03acce/chapters/functional-rxjs-programming.md#follow-a-decision-through-the-levels). Cover the numbers, then cover the names. | The name fixes what happens when the last reader leaves an active feed. The number sets the replay capacity. |
| [283 · RxJS as a DSL](./statements.md#statement-283) | [Change the Bern lookup from 500 to 200 ms](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e2d987696e99e7144c98674c4d2ae138b41d8f0b/lessons/functional-rxjs-programming.md#worksheet). Basel is typed at 500 ms. | Basel reaches `searchLatest()` at 800 ms. A Bern result arriving at 600 ms is still accepted. |

## Find the right starting point

- Search the [glossary](./index.md) for a name, an alias or part of a definition. Select a term’s title to get a direct link.
- Look up [short forms and symbols](./short-forms.md) when you encounter `RIM`, `ST-02` or `T?`.
- Browse [topics](./topics.md) for a family of ideas or [repositories](./repositories.md) for the work behind them.
- Use the [operator index](./operators.md) to connect public names to their strategies and behavior cards. The proposed labels are teaching aids.
- <a href="./RxJS-CSE-Glossary.html" download>Download the offline glossary</a> to search locally. Save the HTML file and open it in your browser. The source links require an internet connection.

## Sources and contributors

Most links point to the revision reviewed for this glossary. They document usage or related material. The earliest introduction of a term can predate the linked text. Statements marked *Discussion* preserve the wording of our conversations.

**[ChatGPT (OpenAI)](https://chatgpt.com/) is the main contributor to the glossary and website.** Its contributions include the definitions, the selection of essential statements, the source indexes, the interactive search and the VitePress implementation.

[Hans Schenker](https://github.com/hansschenker) leads the research and sets the teaching direction for the [RxJS Construction Engine](https://github.com/hansschenker/rxjs-cse). Explore the [project files](https://github.com/hansschenker/rxjs-cse-glossary) or return to the [RxJS Project Portfolio](https://netxpert.ch/).

## TSDoc for Functional RxJS Operators

[284 · Conceptual operator documentation](./statements.md#statement-284) connects [the principle in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/4f1c3721255106eed62cb689f48f3194283aa7dc/chapters/tsdoc-for-functional-rxjs-operators.md#essential-statement) with a decision you can test at the call site.

| What to inspect | What to predict |
| --- | --- |
| Name | Compare `replayWhileObserved(1)` with `replayKeepConnected(1)`. Which connection should survive a gap between readers? |
| Type signature | Both take a number and return a function from `Observable<T>` to `Observable<T>`. The type alone leaves the lifetime decision open. |
| [TSDoc](https://github.com/hansschenker/rxjs-fp-style/blob/e5b270f4899e442566ae5845e0dcf3600fad96a0/src/replay.ts) | The first policy disconnects when the last reader leaves an active source. The second keeps receiving values after the first subscription, even with no readers. |

[Try the worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/3b966dd9aff73e20d586fa45b6f75e26322ac1f9/lessons/tsdoc-for-functional-rxjs-operators.md#worksheet). Keep the buffer size at one so the only change is the connection policy.

## Currying as a Design Strategy

[285 · Partial application](./statements.md#statement-285) · [Book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/b70fd8a3ec58239b1bb8dd80c2c6f429cd4b6f82/chapters/currying-as-a-design-strategy.md#essential-statement) · [Course worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6e8097dd8b5edd40fce7cf2c3460063e424f89fa/lessons/currying-as-a-design-strategy.md#worksheet) · [Report operators](https://github.com/hansschenker/rxjs-curried/blob/068a10529852866c89d76ce474a421249cd1ebcc/examples/functional/reports.ts)

An export and a dashboard use the same report loader. The export needs one request at a time. The dashboard can run three together.

| Who makes the decision? | What they write | What the next person can choose |
| --- | --- | --- |
| Operator author | `const mergeMapLoad = mergeMap(load)` using the strict API | How many loads can run together |
| Application team | `const loadThreeAtOnce = mergeMapLoad(3)` | Which requests to process |
| Dashboard developer | `requests$.pipe(loadThreeAtOnce)` | When to observe or stop the result |

The limit applies per subscription. If three loads are active, a fourth waits for a load to complete. An early progress value leaves its load active. Try the same requests with `loadSequentially` to see how the queue changes.
