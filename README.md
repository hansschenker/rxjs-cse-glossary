# RxJS CSE Glossary

**[Explore the glossary on netxpert.ch](https://netxpert.ch/rxjs-cse-glossary/)** · [285 essential statements](https://netxpert.ch/rxjs-cse-glossary/statements.html) · [Operator index](https://netxpert.ch/rxjs-cse-glossary/operators.html) · [Reading guide](https://netxpert.ch/rxjs-cse-glossary/guide.html)

**Main contributor to the glossary and website — [ChatGPT (OpenAI)](https://chatgpt.com/).**

**Research direction and teaching goals — [Hans Schenker](https://github.com/hansschenker).**

[**Glossary A–Z**](GLOSSARY.md) · [Short forms and symbols](SHORT-FORMS.md) · [Topics](TOPICS.md) · [Operators](OPERATORS.md) · [**Essential statements**](ESSENTIAL-STATEMENTS.md) · [Repositories](SOURCES.md)

**Functional Programming makes functions first-class citizens, enabling function composition.**

**Reactive Extensions makes event sources first-class citizens, enabling event source composition.**

[CF-14](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-14.md) brings the two ideas together in a [pipeable operator](GLOSSARY.md#pipeable-operator). You can pass a predicate to `filter` and a stop source to `takeUntil`. Both choices become part of the description before you subscribe.

## Find your way through the research

**The Knowledge Web connects our repositories. The Glossary connects our concepts.**

This glossary follows the work that led to the [RxJS Construction Engine](https://github.com/hansschenker/rxjs-cse). It brings together **993 entries from 82 repositories** and **285 essential statements**. The examples use RxJS 7.8.2.

| What do you remember? | Where to look |
| --- | --- |
| A word, such as *supersession* | [A–Z glossary](GLOSSARY.md) with short explanations, related names and source links |
| A code, such as RIM, CF-07, ST-02, CON.Latest or T? | [Short forms and symbols](SHORT-FORMS.md) |
| A question about state, time, sharing or verification | [Terms by topic](TOPICS.md), including the [55 strategies](TOPICS.md#strategies) |
| An operator, such as `switchMap` | [114 public names and 110 behavior cards](OPERATORS.md), with links to strategies and OP-01 through OP-22 |
| A sentence that helped an idea click | [Essential statements](ESSENTIAL-STATEMENTS.md), each linked to a term and its source |
| The project where you saw it | [Terms by repository](SOURCES.md) |

**Search offline.** [Download RxJS-CSE-Glossary.html](https://github.com/hansschenker/rxjs-cse-glossary/raw/refs/heads/main/RxJS-CSE-Glossary.html) and open it in a browser. Search by name or meaning, filter by topic or repository, and switch between terms, operators and statements. Only the GitHub links need a network connection.

## Follow one intention through the glossary

*“Wait until typing has been quiet for 300 ms. Then show results only for the latest accepted query.”*

1. [TIM.Quiet](GLOSSARY.md#tim-quiet-wait-for-quietness) explains **when** a query becomes eligible. Each keystroke restarts the quiet period.
2. [CON.Latest](GLOSSARY.md#con-latest-replace-with-latest) explains **which work stays active**. When a new query passes the quiet period, `switchMap` unsubscribes from the previous search.
3. [Physical cancellation](GLOSSARY.md#physical-cancellation) asks **what actually stops**. The request adapter determines whether disconnection also aborts the request.
4. [Sharing](GLOSSARY.md#sharing-shr) asks **who shares the work**. For two views to use one active search, choose how to share it and when the last disconnect should release it.
5. [Verification obligation](GLOSSARY.md#verification-obligation) asks **what to test**. Check when each search starts and ends as well as which results reach the view.

The distinction is visible while the user is still typing. A result from the previous search can arrive before the next query becomes eligible. If every keystroke must invalidate it immediately, the [supersession](GLOSSARY.md#supersession) rule changes. See the [Live Search example](https://github.com/hansschenker/rxjs-cse/blob/main/examples/live-search.md).

What if the user confirms the query or closes the view during the quiet period? [Statements 73 and 74](ESSENTIAL-STATEMENTS.md#policies-as-explicit-decisions) connect that decision to the [CF-15 Live Search experiment](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-15.md#5-policies-as-explicit-decisions).

**Knowledge can be collected quickly. Understanding grows through reflection, experimentation and discovery.**

## Who initiates the next exchange?

[CF-16](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-16.md) follows an app that reacts to an external keystroke, requests the next match from its own index and pushes the result to a display. Three groups of Essential Statements follow that example.

- [77–83 · RxJS Observable as a communication protocol](ESSENTIAL-STATEMENTS.md#rxjs-observable-as-a-communication-protocol) ask who delivers the next value and who can stop the exchange.
- [84–87 · Time, latency and concurrency](ESSENTIAL-STATEMENTS.md#time-latency-and-concurrency) explain how two requests can take the same time to respond yet overlap in only one workflow.
- [88–92 · Communication and composition](ESSENTIAL-STATEMENTS.md#communication-and-composition) explain why closing a search can release a pending query or discard it.

## Similar names, different questions

| Terms | How to tell them apart |
| --- | --- |
| [Interactive computation](GLOSSARY.md#interactive-computation) and [reactive computation](GLOSSARY.md#reactive-computation) | The consumer requests the next value in a pull sequence. The producer initiates delivery in a push sequence. Both can occur inside one application. |
| [Request latency](GLOSSARY.md#request-latency) and [overlapping lifetimes](GLOSSARY.md#overlapping-lifetimes) | Measure the time from one request to its response. Then count how many requests are in flight together. |
| [Five Levels (CF-11)](GLOSSARY.md#five-levels-of-reactive-computation) and [Five Dimensions (CF-15)](GLOSSARY.md#five-dimensions-of-reactive-computation) | The levels explain why we choose a policy such as queuing. The dimensions help us follow the work as one display finishes counting and another stays connected. |
| [RIL](GLOSSARY.md#reactive-intention-language-ril) and [RIM](GLOSSARY.md#reactive-intention-model-rim) | RIL is the language we use to express an intention. RIM is the model we construct. |
| [RKU](GLOSSARY.md#reactive-knowledge-unit-rku) and [RAG](GLOSSARY.md#rxjs-rag) | A knowledge unit describes a behavior. The retrieval project finds candidates and supporting evidence. |
| [CON.Latest](GLOSSARY.md#con-latest-replace-with-latest) and [COO.Latest](GLOSSARY.md#coo-latest-latest-values) | One replaces an active subscription. The other remembers values from several inputs and combines them when triggered. |
| [Batch](GLOSSARY.md#batch) and [Chunk](GLOSSARY.md#chunk) | A batch arrives as an array when a group closes. A chunk is a live inner Observable available when the group opens. |
| [Behavior in FRP](GLOSSARY.md#behavior-frp) and the [behavior equation](GLOSSARY.md#behavior-equation) | A classical FRP behavior gives a value at a time. Strategy, policy and parameterization describe the decisions shaping a workflow. |
| [Operator Periodic System](GLOSSARY.md#operator-periodic-system-ops) and [RxJS OPS](GLOSSARY.md#rxjs-ops) | The first is a proposed way to explore combinations. The second inventories public API names and roles. |

## Teaching an operator

[Essential Statement 93](ESSENTIAL-STATEMENTS.md#teaching-an-operator) connects [conceptual operator documentation](GLOSSARY.md#conceptual-operator-documentation) with the [seven fundamental questions](https://github.com/hansschenker/rxjs-docs/blob/3f237b6b29241153d6bcb022c2e79910e7428616/templates/operator.md#seven-fundamental-questions). In the [withLatestFrom example](https://github.com/hansschenker/rxjs-docs/blob/3f237b6b29241153d6bcb022c2e79910e7428616/operators/withLatestFrom.md), why does a key change update the stored value while only a click produces output?

[Essential Statement 94](ESSENTIAL-STATEMENTS.md#the-linq-heritage-of-rxjs) traces the influence of [LINQ](GLOSSARY.md#language-integrated-query) on RxJS. In [the two-cell experiment](https://github.com/hansschenker/rxjs-dna/blob/c9681bc7e329bd8e1a50725ac983ce90f25d4354/README.md#the-linq-heritage-of-rxjs), `Where` and `Select` explain how to filter and project pairs. What decides when a pair comes into existence?

## Messaging in the Large and in the Small

[Essential Statements 95 and 96](ESSENTIAL-STATEMENTS.md#messaging-in-the-large-and-in-the-small) follow a price update across two boundaries. In [Reactive Trader](https://www.youtube.com/watch?v=oPtyCMUvbc8&t=604s), a server sends a quote to the client. Inside the application, a display can show the latest quote per frame while an automated rule checks every quote it receives. Which updates can each consumer safely skip?

[Essential Statements 97 and 98](ESSENTIAL-STATEMENTS.md#messaging-in-the-large-and-in-the-small) invite a second experiment. Move the trading rule from the browser to the server. The rule still checks each quote against the same price limit. If the browser disconnects, which parts of the workflow can keep running?

## The Whispering Game

The baker ordered twelve rolls. By the time the story reaches the last listener, twelve unemployed trolls are looking for work. Which Whisperer tried to **correct** the story?

[Essential Statements 99–110](ESSENTIAL-STATEMENTS.md#the-whispering-game) follow a [Whisperer](GLOSSARY.md#whispering-game) as both Receiver and Sender. In [the CF-16 experiment](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-16.md#the-whispering-game), compare repeating a story word for word with quietly letting it go. What can the next listener tell from the silence?

## Three levels of uniformity in RxJS

[Essential Statements 111 and 112](ESSENTIAL-STATEMENTS.md#three-levels-of-uniformity-in-rxjs) connect the [Observable protocol](GLOSSARY.md#observable-communication-protocol), the [operator vocabulary shared with LINQ](GLOSSARY.md#language-integrated-query) and the [scheduler](GLOSSARY.md#scheduler-parameter-rsn-t). A search box waits for 300 ms of silence before sending a query. When a test replaces keystrokes with scripted input and the clock with virtual time, which parts of the workflow stay the same?

## Messages and Signals in Reactive Computation

[Essential Statements 113–115](ESSENTIAL-STATEMENTS.md#messages-and-signals-in-reactive-computation) follow [one click through two receivers](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#one-click-two-receivers). The technician reads a coordinate. The apple counter closes the batch. Which result changes if the clerk presses a little farther to the right? What if the clerk presses a little later?

In the [four runs at 25 ms](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#four-actions-at-25-ms), the control sends `false`, completes or fails, or the display disconnects. Predict which run ends with 5 apples and which reaches 12.

## The Three Responsibilities of Reactive Communication

[Essential Statement 116](ESSENTIAL-STATEMENTS.md#the-three-responsibilities-of-reactive-communication) connects Data Messages, Control Signals and Lifecycle Signals. In [two inspections with `concatMap`](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#one-completion-two-responsibilities), A reports its count at 10 ms and completes at 20 ms. Which event lets B start? Compare the [13 control decisions](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#what-can-act-as-a-control-signal) and the glossary entry for [completion action](GLOSSARY.md#completion-action).

## Origins of Control Signals

[Essential Statement 117](ESSENTIAL-STATEMENTS.md#origins-of-control-signals) connects [parameterization](GLOSSARY.md#parameterization) with the [six origins of Control Signals](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#origins-of-control-signals). In the [quiet period experiment](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-19.md#the-rule-and-the-event), readings arrive at 0 and 5 ms. Why does `debounceTime(7)` release the second reading at 12 ms?

## RxJS Operator Responsibilities

[Essential Statement 118](ESSENTIAL-STATEMENTS.md#rxjs-operator-responsibilities) connects an operator’s [semantic role](GLOSSARY.md#semantic-role) to the [eight questions in CF-20](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-20.md#eight-questions-for-choosing-an-operator). Two counters each add 2 and 3. Both displays close at 25 ms. Why does only one show 5? [Move `takeUntil` across `reduce`](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-20.md#which-receiver-gets-completion) and follow the completion signal to its receiver.

## Knowledge for humans and LLMs

[Essential Statements 119 and 120](ESSENTIAL-STATEMENTS.md#knowledge-for-humans-and-llms) explore two uses of the [Family → Strategy → Parameter table](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md). A reader can follow the same count across two families and predict what happens to the sixth value. A language model can use the same vocabulary to select a strategy for saving edits in order. [Which event lets the second save start?](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md#verify-the-decision)

## Changing perspective without losing context

[Essential Statement 121](ESSENTIAL-STATEMENTS.md#changing-perspective-without-losing-context) connects [intention-driven navigation](GLOSSARY.md#intention-driven-navigation) with the [Family → Strategy → Parameter table](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md#one-table-two-uses). Expand `BND.Signal`, then filter by `sig$` to find other strategies that use a control signal. The family names stay visible. What does the same signal close in `BND.Signal` and in `LIF.Terminate`?

## Understanding parameters through observation

[Essential Statement 122](ESSENTIAL-STATEMENTS.md#understanding-parameters-through-observation) illustrates [parameterization](GLOSSARY.md#parameterization) with one small change. Send the values 1 through 6 and then complete. Keep the batch size at five and change the start interval from five to two. How many batches contain the value 5 with `bufferCount(5, 5)` and with `bufferCount(5, 2)`? [Check your prediction in the vocabulary guide](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md#for-humans-an-overview).

## Functional Reactive Programming

[Essential Statements 123 and 124](ESSENTIAL-STATEMENTS.md#functional-reactive-programming) connect [Functional Reactive Programming](GLOSSARY.md#functional-reactive-programming) with [first-class event sources](GLOSSARY.md#first-class-event-sources). In [CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#the-ball-at-6-ms), a click selects A at 3 ms and the mouse moves to B at 5 ms. A second display connects at 6 ms. Why does it receive A? Follow [snapshot](GLOSSARY.md#snapshot-frp) and [hold](GLOSSARY.md#hold-frp) through the two displays, then [check what happens when both leave](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#6-verification).

## Snapshot and hold

[Essential Statement 125](ESSENTIAL-STATEMENTS.md#snapshot-and-hold) connects [SNAPSHOT](GLOSSARY.md#snapshot-frp) with [HOLD](GLOSSARY.md#hold-frp). One mouse report, three clicks. How many selections did you make? [Compare the two traces in CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#snapshot-and-hold-in-rxjs), then try [FRP Combinators in the Operator Toolbox](https://github.com/hansschenker/rxjs-operator-toolbox/tree/main/frp-combinators). A ball at rest can hide three distinct deliveries.

## Hold and integral

[Essential Statement 126](ESSENTIAL-STATEMENTS.md#hold-and-integral) connects [HOLD](GLOSSARY.md#hold-frp) with [INTEGRAL](GLOSSARY.md#integral-frp). A ball starts at 10 px and moves to the right at 4 px/s. After half a second, HOLD still remembers the velocity. INTEGRAL has advanced the position to 12 px. What happens if the same velocity applies for one more second? Explore [Follow Mouse on Spring Motion in CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#follow-mouse-on-spring-motion) and [FRP Combinators in the Operator Toolbox](https://github.com/hansschenker/rxjs-operator-toolbox/tree/main/frp-combinators).

## Reactive values and transformations

[Essential Statements 127 and 128](ESSENTIAL-STATEMENTS.md#reactive-values-and-transformations) ask what you want to reuse. You can pass the same [Observable](GLOSSARY.md#first-class-event-sources) to a renderer and a recorder. You can also compose [pipeable operators](GLOSSARY.md#pipeable-operator) into a reusable transformation before choosing a source. In CF-21, compare [serial composition](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#serial-composition) with [parallel composition](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#parallel-composition). Which step needs the previous result? Where do two paths accept inputs independently?

## Order and structure

[Essential Statements 129–131](ESSENTIAL-STATEMENTS.md#order-and-structure) ask two questions. What flows through the connection? Which connections can an arriving value change? [CF-15](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-15.md#order-and-structure) separates receiving an Observable from [subscribing to it](GLOSSARY.md#flattening). In [CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#static-descriptions-and-dynamic-branches), a display switches from player A to player B. If B reported a position before the switch, which workflow can show it immediately? [Picture a simple static path and a complex dynamic path](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-15.md#picture-the-paths).

## Continuous time, Behaviors and Event Streams

[Essential Statement 132](ESSENTIAL-STATEMENTS.md#continuous-time-behaviors-and-event-streams) connects a [Behavior](GLOSSARY.md#behavior-frp) with the times we observe it. Two photographs show a ball at the same spot. Did it move? Follow [the Staltz–Patai exchange in CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#continuous-time-behaviors-and-event-streams), then [compare the held position with the spring’s position halfway through a cycle](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#where-was-the-ball-halfway-through).

## Property-based testing and invariants

[Essential Statements 133–136](ESSENTIAL-STATEMENTS.md#property-based-testing-and-invariants) ask what must hold throughout an execution. A display can finish at A after missing a click. It can also end with the right pair after showing a [mixed revision](GLOSSARY.md#diamond-glitch). [CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#quickcheck-style-property-based-testing-and-invariants) turns an [invariant](GLOSSARY.md#invariant) into a check over generated histories. Run the [five TypeScript experiments](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/examples/CF-21.quickcheck.test.mts) to see how [property-based testing](GLOSSARY.md#property-based-testing) finds and simplifies each failure.

## Learning from first principles

[Essential Statement 137](ESSENTIAL-STATEMENTS.md#learning-from-first-principles) connects [First Principles Thinking](GLOSSARY.md#first-principles-thinking) with a practical choice. Can a second click reuse the same mouse report? Predict what `snapshot` and `sample` will each deliver, then [check the three actions in CF-21](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-21.md#how-a-counterexample-becomes-a-teaching-example).

## How to read the sources

The glossary includes our own vocabulary, proposed teaching names and established concepts that help explain the projects. A source link points to a document or passage at the revision reviewed. It establishes usage or context. Historical priority across repositories and conversations remains open. The [CF-01 to CF-21 synthesis](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-01-21-INSIGHTS.md) connects the chapters. [CF-07](https://github.com/hansschenker/rxjs-cf/blob/4795b1346152e3deb49566bbb2aad4324fa59181/docs/CF-07.md) covers subscription lifetimes.

196 statements marked *Discussion* preserve the wording of our conversations. The other 89 come from the linked texts. The [proposed operator names](TOPICS.md#proposed-operator-names) help with discovery. For example, `gateLatestAfterSilence` is a discussion label for `debounceTime`. The [operator index](OPERATORS.md) identifies the actual exports.

## Maintaining the glossary

Edit [terms.tsv](data/terms.tsv), [statements.tsv](data/statements.tsv) or [operators.tsv](data/operators.tsv). Keep term IDs stable so existing links continue to work. Use semicolons between lookup names and record the reviewed Git revision in [sources.json](data/sources.json). If a source quotation changes in a later revision, keep the original wording and use `<40-character commit SHA>:path#Lnumber` in its path field. Statement 16 is an example. Run `node tools/build.mjs` with Node.js 22 or later to rebuild the indexes and offline file. The build uses no external packages. Update the counts on this page when the collection changes.

## Vite and VitePress

Use Node.js 22 or later. The [portfolio](https://github.com/hansschenker/hansschenker.github.io) builds with Node.js 24.

```bash
npm ci
npm run dev
```

Open the local URL printed by VitePress under `/rxjs-cse-glossary/`. The development server generates the data before starting. After changing the TSV files run `npm run generate` again. The Markdown, offline and web editions share the same entries and source references.

```bash
npm run build
npm run preview
```

The production build renders seven pages, copies the offline file and checks internal links, term IDs, references, credits and the sitemap. Vite serves the preview from `docs/.vitepress/dist`. The generated site stays out of Git.

### Publishing

The [glossary workflow](.github/workflows/docs.yml) checks changes to this repository. The [portfolio workflow](https://github.com/hansschenker/hansschenker.github.io/blob/main/.github/workflows/pages.yml) builds the glossary from `main` and includes it in the GitHub Pages deployment at [netxpert.ch/rxjs-cse-glossary/](https://netxpert.ch/rxjs-cse-glossary/). Future glossary changes go live on the next portfolio deployment. The portfolio workflow also supports a manual run.

## Related repositories

[RxJS Knowledge Web](https://github.com/hansschenker/rxjs-knowledge-web) is the central repository index. [RxJS CSE Plan](https://github.com/hansschenker/rxjs-cse-plan) records the architecture decisions and milestones.

## Fallback operator family

[Essential Statements 138–139](ESSENTIAL-STATEMENTS.md#fallback-operator-family) connect explicit fallback policies with operator family design. Compare the four policies and all three notification kinds in the [Fallback operator family](https://github.com/hansschenker/rxjs-operator-toolbox/blob/cfc8fbdf5ccad35aa717185b98cbf3151e4ce71f/fallback/README.md).

## Stable Core, Open Behavior and Discovery → Design → Verification

[Essential Statements 140–153](ESSENTIAL-STATEMENTS.md#operator-consolidation) preserve our discussion on consolidating the operator vocabulary, extending behavioral families, maintaining a stable core, clean abstraction and discovering invariant responsibilities. See [the design philosophy](https://github.com/hansschenker/rxjs-operator-redesign/blob/1839fef0d819a8ba424e82d3c0b4be3df8e3bbab/docs/DESIGN-PHILOSOPHY.md). Approximately 30 core operator abstractions is a research hypothesis. The stable core should emerge through analysis, design and independent verification, not a numerical quota.

## Family, strategy, parameter and invariants

[Essential Statement 154](ESSENTIAL-STATEMENTS.md#family-strategy-parameter-and-invariants) connects [parameterization](GLOSSARY.md#parameterization) with an [invariant](GLOSSARY.md#invariant). Which event decides the boundary when a policy takes a number, a predicate or a signal? Both `takeD('count', 3)` and `takeD('last', 3)` take the same number. Only one can finish on the third arrival while the source stays open. [Read the policy types in RD-06](https://github.com/hansschenker/rxjs-operator-redesign/blob/6d5845a9e0ec333bc825e4e88365681e7b9ad7dd/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#read-the-policy-type-as-a-question), then [replay the smallest counterexample](https://github.com/hansschenker/rxjs-operator-redesign/blob/6d5845a9e0ec333bc825e4e88365681e7b9ad7dd/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#a-counterexample-in-one-value).

## Policy types

[Essential Statement 155](ESSENTIAL-STATEMENTS.md#policy-types) invites you to [read the policy type as a question](https://github.com/hansschenker/rxjs-operator-redesign/blob/6d5845a9e0ec333bc825e4e88365681e7b9ad7dd/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#read-the-policy-type-as-a-question). In `TakePolicy<T>`, a number sets a limit, a predicate tests each arrival and a signal lets another source decide when to stop. Which [policy](GLOSSARY.md#policy) can end the sequence when a stop button is pressed between arrivals?

## Responsibility areas

[Essential Statement 156](ESSENTIAL-STATEMENTS.md#responsibility-areas) turns [operator discovery](GLOSSARY.md#intention-driven-navigation) into five questions. A packing station needs overlapping Batches of readings. Start with Segmentation, choose the Buffer [family](GLOSSARY.md#family) and select the Count [policy](GLOSSARY.md#policy). In `bufferD('count', 5, 2)`, which number limits the size and which one determines where Batches start? Every Batch holds at most five readings, and a new one starts every two readings. [See what happens when someone presses Stop in RD-07](https://github.com/hansschenker/rxjs-operator-redesign/blob/21613cda918739ede434607e87ac693b02756690/research/RD-07-RESPONSIBILITY-AREAS.md#what-does-stop-mean).

## Operator composition

In Snake, which turn can affect the next tick? In dynamic server-side pagination, can a late response for page 7 replace the first page of new filter results? [Essential Statements 157–160](ESSENTIAL-STATEMENTS.md#operator-composition) connect both questions to the order of operators. [Compare the workflows in RD-08](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-08-OPERATOR-COMPOSITION.md), then revisit [What moves and what stays the same](ESSENTIAL-STATEMENTS.md#what-moves-and-what-stays-the-same).

## Reactive Computation

[Essential Statement 161](ESSENTIAL-STATEMENTS.md#reactive-computation) connects [Reactive computation](GLOSSARY.md#reactive-computation) with [the LINQ and Rx.NET heritage](https://github.com/hansschenker/rxjs-cf/blob/292af76bf08e21471bc0eb8f1a150fe3e466f84e/docs/CF-23.md#the-linq-and-rxnet-heritage). You type `Rx` and delete the `x` after 100 ms. Can a search for `Rx` still start at 300 ms? [Move the filter across the timer in CF-23](https://github.com/hansschenker/rxjs-cf/blob/292af76bf08e21471bc0eb8f1a150fe3e466f84e/docs/CF-23.md#which-edits-count-as-activity) and predict which edits each timer sees.

## The Topology of Reactive Computation

[Essential Statements 162–164](ESSENTIAL-STATEMENTS.md#the-topology-of-reactive-computation) trace [Line, Branch, Loop, Split and Join](https://github.com/hansschenker/rxjs-cf/blob/7a091d47c1b8b002cc6747f85a79572a3ad9cac6/docs/CF-24.md#five-structures) through one search. A page contributes items to the list and a link to the next request. [Follow the feedback Loop with `expand`](https://github.com/hansschenker/rxjs-cf/blob/7a091d47c1b8b002cc6747f85a79572a3ad9cac6/docs/CF-24.md#pagination-with-expand), then [close the list at 15 ms](https://github.com/hansschenker/rxjs-cf/blob/7a091d47c1b8b002cc6747f85a79572a3ad9cac6/docs/CF-24.md#who-owns-page-two). Can the count still reach five?

## Lessons from Matthew Podwysocki on early Rx

[Essential Statements 165–170](ESSENTIAL-STATEMENTS.md#lessons-from-matthew-podwysocki-on-early-rx) are our reading of [Podwysocki’s 2010 interview](https://www.dotnetrocks.com/details/558). In [Mouse Drag](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/a1c5c23a0f45da6c82f4bc4b2c67c7d64b7d4908/chapters/01-history-and-evolution.md#mouse-drag), which connection ends when you release the button? In [Dictionary Suggest](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/a1c5c23a0f45da6c82f4bc4b2c67c7d64b7d4908/chapters/01-history-and-evolution.md#dictionary-suggest), why can a reply for `mat` still reach the screen after you type `math`? [Chapter 1 of RxJS Deep Dive](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/a1c5c23a0f45da6c82f4bc4b2c67c7d64b7d4908/chapters/01-history-and-evolution.md#matthew-podwysocki-on-early-rxnet-and-rxjs) traces both examples on a virtual clock.

## Unification and composition

[Essential Statement 171](ESSENTIAL-STATEMENTS.md#unification-and-composition) connects the [Unifying Async Model](GLOSSARY.md#unifying-async-model) with [event-source composition](GLOSSARY.md#event-source-composition). A button, a speech recognizer and a ticket reader can each supply a station name. Once all three deliver names as Observable sequences, how do we accept the first nonblank name? [Compare the same rule in Rx.NET and RxJS](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/a1c5c23a0f45da6c82f4bc4b2c67c7d64b7d4908/chapters/03-rx-net.md#three-sources-one-decision).

## Computational movement and topology

[Essential Statement 172](ESSENTIAL-STATEMENTS.md#computational-movement-and-topology) brings the [two-level teaching model](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/6991f16191988ca409c34f686b61d63f1409ab2d/chapters/04-first-principles.md#a-two-level-teaching-model) into the station finder. The list and the badge agree on five matches. Did they make [three requests or six](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/6991f16191988ca409c34f686b61d63f1409ab2d/chapters/04-first-principles.md#three-requests-or-six)? Follow the page links, then count the connections.

## What the RxJS examples teach

[Essential Statements 173–175](ESSENTIAL-STATEMENTS.md#what-the-rxjs-examples-teach) follow one question through [25 RxJS examples](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#sample-index). Which events reach the next operator? In [Autocomplete](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#which-edit-cancels-a-search), clearing the input can cancel a lookup only if the empty query reaches the switching decision. In [the four-policy experiment](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#three-levels-of-reactive-learning), the same two requests produce four different outcomes. Compare the branch lifetimes, then try the same reasoning with pointer gestures and stock alerts.

## Time, Motion and State in Reactive Computation

[Essential Statements 176–181](ESSENTIAL-STATEMENTS.md#time-motion-and-state-in-reactive-computation) follow three experiments in [CF-25](https://github.com/hansschenker/rxjs-cf/blob/32b7f453f8ced451132fada86c927b946433e770/docs/CF-25.md). A train symbol moving towards 100 gets a new destination of 20 while the display shows 40. Why might it jump to 100 even after the old move has been cancelled? Try **Redirect** in the Motion Lab, then use **Coast** to release the accelerator between frames and **Monitor** to compare five icon updates with two gauge readings.

Statement 181 revisits [Statement 8](ESSENTIAL-STATEMENTS.md#what-moves-and-what-stays-the-same) and [Statement 175](ESSENTIAL-STATEMENTS.md#what-the-rxjs-examples-teach). Which parts of the workflow could you reuse if the train symbol became a progress bar?

## Four questions about operator behavior

[Essential Statement 182](ESSENTIAL-STATEMENTS.md#four-questions-about-operator-behavior) gives you four questions to ask when reading a [Reactive Knowledge Unit](GLOSSARY.md#reactive-knowledge-unit-rku). Try them on [`bufferCount(3)`](https://github.com/hansschenker/rxjs-rku/blob/4494e243bbf789bbc81b0a99f9bc440654816d3f/cards/bufferCount.md#behavioral-contract).

A sensor sends 2 at 0 ms and 3 at 5 ms. At 8 ms the display is still blank. Where are those two readings? Each connection holds its own batch and normally releases it on the third reading. If the sensor completes now, the display receives `[2, 3]` and then `complete`. If the sensor fails, only the error arrives. If the display disconnects, it receives neither a batch nor a terminal notification.

## Concurrency, Backpressure and Distribution in Reactive Computation

[Essential Statements 183–187](ESSENTIAL-STATEMENTS.md#concurrency-backpressure-and-distribution-in-reactive-computation) connect [CSP](GLOSSARY.md#communicating-sequential-processes) and [backpressure](GLOSSARY.md#backpressure) with three [CF-26 experiments](https://github.com/hansschenker/rxjs-cf/blob/bdac564c3356bd0aeef59228be26dce0e2092fc3/docs/CF-26.md#2-specification). Tickets A, B and C finish at one, two and three seconds. [Where is C after half a second?](https://github.com/hansschenker/rxjs-cf/blob/bdac564c3356bd0aeef59228be26dce0e2092fc3/docs/CF-26.md#where-is-c) Move `repeat(3)` across `concatMap` and count the reads. Then [move `share()` across the print operation](https://github.com/hansschenker/rxjs-cf/blob/bdac564c3356bd0aeef59228be26dce0e2092fc3/docs/CF-26.md#3--share). Can both displays agree even when the printer runs twice?

## Communication, Computation and Composition in RxJS

[Essential Statements 188–192](ESSENTIAL-STATEMENTS.md#communication-computation-and-composition-in-rxjs) follow a reading along the [Apple Conveyor](GLOSSARY.md#apple-conveyor). At 200 ms the scale reports 90 g. The display stays at 150 g. Which [communication channel](GLOSSARY.md#communication-channel) carried the reading, and which station received it?

[Trace B through CF-27](https://github.com/hansschenker/rxjs-cf/blob/d54bdb7ad62a259847ba121440273516c613ffab/docs/CF-27.md#the-apple-conveyor), then try the same case in [CSP’s process algebra](GLOSSARY.md#process-algebra). Can the scale move on to C if the receiver refuses the handoff? In the [two-display experiment](https://github.com/hansschenker/rxjs-cf/blob/d54bdb7ad62a259847ba121440273516c613ffab/docs/CF-27.md#who-owns-the-total), how can Hall show 330 g without ever receiving A?

## The Algebra of Reactive Computation

[Essential Statements 193–197](ESSENTIAL-STATEMENTS.md#the-algebra-of-reactive-computation) ask when we can replace one workflow with another. In [CF-28](https://github.com/hansschenker/rxjs-cf/blob/41c26685b9604788492dc89878b4891f272558a4/docs/CF-28.md), the desk display shows A at 30 ms in both runs. A second display joins at 15 ms. [Why does it receive A in one run and B in the other?](https://github.com/hansschenker/rxjs-cf/blob/41c26685b9604788492dc89878b4891f272558a4/docs/CF-28.md#3--which-ticket-does-hall-receive)

The second display supplies a [distinguishing context](GLOSSARY.md#distinguishing-context). Try the other [three experiments](https://github.com/hansschenker/rxjs-cf/blob/41c26685b9604788492dc89878b4891f272558a4/docs/CF-28.md#3-verification) and use [congruence](GLOSSARY.md#congruence) to ask which differences an allowed composition can reveal.

## Continuations and Reactive Computation

[Essential Statements 198–202](ESSENTIAL-STATEMENTS.md#continuations-and-reactive-computation) follow a single ticket to two waiting consumers. In [CF-29](https://github.com/hansschenker/rxjs-cf/blob/c616194d8127f3d25ff84bd64b119800ad969a85/docs/CF-29.md), Desk and Hall each request one ticket. Reverse their requests and see who receives A. Then [connect both displays to one shared reader](https://github.com/hansschenker/rxjs-cf/blob/c616194d8127f3d25ff84bd64b119800ad969a85/docs/CF-29.md#the-two-consumer-experiment). Does changing the order still change who receives A?

[Communicating Sequential Processes](GLOSSARY.md#communicating-sequential-processes) explains how processes coordinate. [Continuation-passing style](GLOSSARY.md#continuation-passing-style) expresses the remaining work as a function. The [Continuation Monad](GLOSSARY.md#continuation-monad) shows how to insert another step before the final [continuation](GLOSSARY.md#continuation).

## Operator Composition and Continuations

[Essential Statements 203–207](ESSENTIAL-STATEMENTS.md#operator-composition-and-continuations) ask why `map` connects before `filter` even though `filter` sees each weight first. Follow the [three phases of Reactive Computation](GLOSSARY.md#three-phases-of-reactive-computation) in [CF-29](https://github.com/hansschenker/rxjs-cf/blob/d87e9d5c2819d2dfccb904b5b8d25ebf882ab9a8/docs/CF-29.md#where-is-the-continuation-in-pipe). The [Apple Conveyor experiment](https://github.com/hansschenker/rxjs-cf/blob/d87e9d5c2819d2dfccb904b5b8d25ebf882ab9a8/docs/CF-29.md#the-apple-conveyor-experiment) shows why rejecting 100 g lets the next apple through, while `take(1)` after labeling closes the line at 150 g.

## Event, Callback and Resource Adapters

[Essential Statement 208](ESSENTIAL-STATEMENTS.md#event-callback-and-resource-adapters) asks what stays active when both displays disconnect. With `fromEvent`, each display removes its own listener. With `bindCallback`, one measurement can finish after both displays leave. A returning display can still receive that result if it reconnects to the same Observable.

Compare the [five adapters in SRC-02](https://github.com/hansschenker/rxjs-rag/blob/2562a1652f5df9c7ffd384f5958610d0c1955f1e/docs/SRC-02.md#what-does-a-second-connection-start) and trace the [connection plan](GLOSSARY.md#connection-plan) for each display.

## Making behavior explicit in operator names

[Essential Statement 209](ESSENTIAL-STATEMENTS.md#making-behavior-explicit-in-operator-names) asks what a reader can predict from a name. If you know `merge`, `map` and `All`, try reading [`mergeMapAll`](GLOSSARY.md#mergemapall) aloud. Map each query to a Branch, let the Branches overlap and bring their replies into one sequence.

In the [station search](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/04-first-principles.md#where-did-all-go-in-mergemap), the traveller types **Bern** while the search for **Ber** is still running. Can Berlin appear after Bern? The word *merge* tells you why it can. In RxJS 7.8.2, write `mergeMap(lookup)`.

## Practical RxJS Operator Naming Scheme

[Essential Statement 210](ESSENTIAL-STATEMENTS.md#practical-rxjs-operator-naming-scheme) introduces the [Practical RxJS Operator Naming Scheme](GLOSSARY.md#practical-rxjs-operator-naming-scheme).

**Operator Name = Behavioral Root + [Explicit Behavioral Modifier] + [Explicit Input Form]**

Read the proposed name `takeLastCount(3)` one part at a time. What does `take` do? Which end does `Last` select? What does `Count` tell you about the 3? Try the RxJS call `takeLast(3)` with 1, 2, 3, 4, 5. You receive 3, 4 and 5 separately when the source completes.

Start with [62 behavioral roots](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/naming-lessons.md#behavioral-roots), then explore [14 modifiers](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/naming-lessons.md#modifiers) and [16 input forms](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/naming-lessons.md#input-forms). Try reading the [114 names in the Naming Test](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/practical-naming.md#naming-test) before looking at the proposed spellings.

## From business intention to verified behavior

[Essential Statement 211](ESSENTIAL-STATEMENTS.md#from-business-intention-to-verified-behavior) follows a business rule through the [RxJS Construction Engine](GLOSSARY.md#rxjs-construction-engine-cse). A customer types a second search term. If both implementations show the new answer at 40 ms, what would convince you that the old search was disconnected?

[Follow the two connections](https://github.com/hansschenker/rxjs-cse/blob/fd48d7be383382d8aa6f25c8986513c9740ff0a5/GOAL.md#one-clock-four-decisions) and compare the result with the [Definition of Achieved](https://github.com/hansschenker/rxjs-cse/blob/fd48d7be383382d8aa6f25c8986513c9740ff0a5/GOAL.md#definition-of-achieved).

## Reactive messaging

[Essential Statement 212](ESSENTIAL-STATEMENTS.md#reactive-messaging) asks whether a chat can display all 100 messages exactly once and still get the conversation wrong. In [Advanced Acceptance Test 01 — Reactive Messaging](https://github.com/hansschenker/rxjs-cse/blob/main/acceptance/AAT-01.md), message 43 arrives before 41 and 42. Predict when 43 may appear, then check [the order and timing of the display](GLOSSARY.md#semantic-correctness-and-verification).

## The Structure of Reactive Values

[Essential Statements 213–214](ESSENTIAL-STATEMENTS.md#the-structure-of-reactive-values) revisit the 100-message chat in [CF-30](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-30.md). Ayşe’s history request fails at 52 ms. Can she still read the next group message at 72 ms? Follow the live connection to see how [reactive architecture](GLOSSARY.md#reactive-architecture) affects the answer.

Then give Ayşe’s phone a cached copy of message 42. How can the same ordering rule release 43 one millisecond earlier? Use [Value, Means and Form](GLOSSARY.md#structure-of-reactive-values) to explain what changed for Ayşe and what the developers could leave alone.

## Static Coordination

[Essential Statement 215](ESSENTIAL-STATEMENTS.md#static-coordination) asks which two readings belong together. Sensor A reports at frames 1 and 4. Sensor B reports at 2 and 6. When A sends its second reading, `combineLatest` pairs it immediately with B’s first. `zip` waits until frame 6 for B’s second reading. `forkJoin` waits until the last sensor finishes at frame 10 and uses their final readings.

Follow [the same two sensors through five coordination rules](https://github.com/hansschenker/rxjs-rag/blob/adf3cc50a8c3719ce2932fe2782fbc39ec39eac6/docs/SRC-04.md#two-inputs-five-results) and predict when each result completes.

## Richard Bird and the Theory of Lists

[Essential Statement 216](ESSENTIAL-STATEMENTS.md#richard-bird-and-the-theory-of-lists) connects Bird’s list calculus to the [Algebra of Reactive Computation](GLOSSARY.md#algebra-of-reactive-computation). A bike station opens with eight bikes and closes with ten. How could it have lost seven bikes between two reports?

[Derive the minimum segment sum in ALG-09](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/6d7a943879fdb596ac586a963d27cd34184a8a95/chapters/ALG-09.md#deriving-the-minimum-segment-sum). Follow the two rows of state to see why a return of two bikes changes the next calculation even while the displayed record stays the same.

## The Algebra Already Implemented in RxJS

[Essential Statements 217–219](ESSENTIAL-STATEMENTS.md#the-algebra-already-implemented-in-rxjs) suggest a teaching order. Read the [implementation table in ALG-10](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#1-the-algebra-already-implemented-in-rxjs) from the middle column back to the first. Teach `reduce`, then let learners derive `count`, `min`, `max` and `toArray`.

Give each reader 4, 2 and 7. What must each remember? Now close the source without sending a reading. [Check the four answers](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#2-teach-reduce-first) and use the [seeded reduction law](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#4-the-seeded-reduction-law) to explain why the opening value matters.

## Theme-Based Teaching of RxJS

[Essential Statements 220–222](ESSENTIAL-STATEMENTS.md#theme-based-teaching-of-rxjs) introduce a teaching order for [21 Main Themes](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#21-main-themes) in the RxJS Deep Dive course.

**Theme → Strategy → Policy → Parameterization → Operator**

The dispatcher wants the bike count after every change. The accountant asks for it only at closing. Both start with eight. Changes of +3, −2 and +1 arrive at 10, 20 and 30 ms. The station closes at 40 ms. Which step in [the teaching hierarchy](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#the-teaching-hierarchy) gives them different answers at 35 ms? Try case 1 in the [offline practice cards](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/raw/aa960f3190050ce5fb2be3355883bdb60e582cbf/labs/09/Theme-Cards.html).

## Martin Odersky and the Reactive Manifesto

[Essential Statements 223–225](ESSENTIAL-STATEMENTS.md#martin-odersky-and-the-reactive-manifesto) follow [three levels of the RxJS course](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#the-three-level-teaching-model). A function counts a press. Two views share the counts. A hundred readers apply the same recovery rule. Which of these decisions can change the workload of a whole service?

Start with [one ticket reading and a sequence of readings](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/course-outline.md#level-2--reactive-programming). Then [compare four retry schedules](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#the-100-reader-experiment). Every reader sees G2 at 72 ms. Why does the last D43 move from 81 to 90 ms when the peak falls from 100 to 10 retries per millisecond?

## Branch connection and the start of work

[Essential Statement 226](ESSENTIAL-STATEMENTS.md#branch-connection-and-the-start-of-work) separates [flattening policy](GLOSSARY.md#flattening-policy) from [source creation](GLOSSARY.md#source-creation). The second country lookup takes 50 ms. How can it finish at 150 ms when its Branch connects at 300 ms?

Try the [Earthquakes worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/21434707b3c1173cab3e621bf0cf56e3d9e4605a/lessons/earthquakes.md#worksheet--four-observations) with `concatAll`. Change only when work starts. Close the reader at 120 ms and compare the jobs that finish with the replies the reader receives.

## Principles of Reactive Programming in RxJS

[Essential Statement 227](ESSENTIAL-STATEMENTS.md#principles-of-reactive-programming-in-rxjs) puts [Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) into practice. In the [five-chapter curriculum](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/672e4e1c81c83501cd4bc81d7d54eb1d38540495/lessons/principles.md), two counters receive 2 and 3. Move the Finish signal across the reduction. Both displays close at 25 ms. Which one prints 5?

In the [final assignment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/672e4e1c81c83501cd4bc81d7d54eb1d38540495/assignments/100-readers.md), 100 inboxes must recover a reply by 85 ms with at most 20 retry starts per millisecond. Choose a schedule. Then move the deadline to 84 ms. Can every reader still get the reply in time?

## Pict and RxJS

[Essential Statement 228](ESSENTIAL-STATEMENTS.md#pict-and-rxjs) connects [RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl) with the picture language [Pict](https://docs.racket-lang.org/rhombus-pict/index.html). Two fish side by side form another picture. Two Observable sequences merged together form another Observable sequence. Each result can become the next input.

In the [RxJS Animation Lab](https://netxpert.ch/rxjs-animations/#replacement), press **Replay**. A sea urchin replaces a fish in two tanks. Why do the spines stick out of only one? [Follow the measurements](https://github.com/hansschenker/rxjs-animations/blob/503d50ffdd140a368437c0813fcb4e7b678180af/docs/pict-and-rxjs.md) as the picture changes.

## RxJS as a DSL for Composing Reactive Computations

[Essential Statements 229–231](ESSENTIAL-STATEMENTS.md#rxjs-as-a-dsl-for-composing-reactive-computations) connect [RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl), [composition](GLOSSARY.md#composition) and [choosing behavior from an intention](GLOSSARY.md#intention-driven-navigation). Apply operators to a source and you get another Observable. Combine the operators themselves and you get a rule you can use on another source.

**RxJS gives us a language for describing, composing and executing reactive computations. By naming reusable compositions in the vocabulary of a business, we can build a domain-specific language for expressing that business’s scenarios.**

At the [ticket desk](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#from-rxjs-to-the-language-of-a-business), a clerk asks for a receipt with **up to two** useful searches. An auditor needs **exactly two**. Which rule releases a receipt when the desk closes after one search? [Run the TypeScript lab](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/labs/dsl/README.md) to compare completion with cancellation at the same moment.

## Concurrency Policies and their Scope

[Essential Statements 232–234](ESSENTIAL-STATEMENTS.md#concurrency-policies-and-their-scope) ask which commands must wait for one another. In [Why did Bern come back?](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/067cf6ce3da74f5efd93646649eadaf642dc095a/chapters/saved-stations.md), a traveller saves Bern twice, removes it, then saves Basel. Each write takes 100 ms. How can a removal overtake an earlier save?

[CF-31](https://github.com/hansschenker/rxjs-cf/blob/6d00d3510639b776df4fd953dabe6a1a630842b2/docs/CF-31.md) keeps the same four commands and changes who shares a queue. Try one queue per kind of operation, one for everything and one per station. Two runs leave just Basel on screen. **When did the Basel write start?**

## 10 Rules for Functional Reactive Programming

[Essential Statements 235–237](ESSENTIAL-STATEMENTS.md#10-rules-for-functional-reactive-programming) follow one FizzBuzz rule from a single number to a sequence. The [course lesson](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/8e6618c55d1a3eb95bb4bf1a954114856d81a9d7/lessons/06-functional-reactive-programming.md) asks what `map` can decide from the current number and what `scan` must remember.

Anna saves her first result, **Fizz**. After Ben plays three rounds, Anna’s first array contains six answers. [Why did the second reader start at four?](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/28caf83560fbb9435ec9afa7d45f7639244abc75/chapters/fizz-buzz.md) Try the three experiments. Which change gives Ben a fresh start? Which one also preserves Anna’s first result?

## Higher-Order Functions and Combinators

[Essential Statements 238–240](ESSENTIAL-STATEMENTS.md#higher-order-functions-and-combinators) ask two questions about a function. **Does it accept or return a function? What does it combine?** In the [course lesson](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/70b40c3658b2dbb5b384a4512514764e4ba9d865/lessons/higher-order-functions-and-combinators.md#parser-combinators-and-observable-combinators), parser combinators build parsers from simpler parsers. Observable combinators such as `merge` build Observables from other Observables. Standalone `pipe` combines operators into another operator.

[Two queries, three pairs](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/acbe8b7a7bb88cf9eb828fd2b87b25c65e7b5370/chapters/02-linq.md#is-a-combinator-always-a-higher-order-function) follows a station display. Bern is the second and final query. Why can switching to French still change the display?

## Our Third Step — Discovering the Principles of Reactive Computation

[Essential Statements 241–243](ESSENTIAL-STATEMENTS.md#our-third-step) ask how we learn to reason with RxJS. A traveller changes **Ber** to **Bern** at 400 ms. The next search must wait until 700 ms. **When does the first search lose the right to update the screen?**

[Follow the reasoning in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/b614181061773584275b52498db3206dc9aaa1cf/chapters/our-third-step.md), then [try the course exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/833b2731b4bab5af9491ffc1578abfa5b33fd33d/lessons/our-third-step.md). In Snake, a second key arrives before the next tick. Which decision can that key still change?

## Latency, Failure and Multiplicity

**The board already shows two bikes. Can the lookup still fail?** [Essential Statements 244–246](ESSENTIAL-STATEMENTS.md#latency-failure-and-multiplicity) compare a Scala Future, a JavaScript Promise and an RxJS Observable. A Future or Promise represents a single outcome that may arrive later. The application decides how to recover from a failure.

[Follow Bern’s bike count in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/f5a751e3079cb29b9d42b243103d017e6f5c103b/chapters/frp-principles.md#latency-failure-and-multiplicity). An Observable can report a cached count and later signal that the refresh failed. [Try the course exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/f3910523cc2b3e975e20c61b053375602cf1a6d7/lessons/future-promise-observable.md#latency-failure-and-multiplicity) with Basel selected while Bern is still checking. Which lookup can update the board next?

## The Symmetry of Success and Failure

[Essential Statements 247–249](ESSENTIAL-STATEMENTS.md#the-symmetry-of-success-and-failure) pair `map` with `recover` and `flatMap` with `recoverWith` on Scala Futures. [Start with the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/7bdb70a011c4f26a18a80e6821fe02d9d69a15e5/chapters/frp-principles.md#the-symmetry-of-success-and-failure) and ask two questions. Which outcome calls the function? Does it return a value or another Future?

[Try the course exercise](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/0bd980b6113bfe6e5d5d8d82433ed0738ac8a8ce/lessons/future-promise-observable.md#the-symmetry-of-success-and-failure). Bern’s board shows **two bikes** in four runs. Which runs needed a second lookup? Check the connections to find out.

## From Iterable to Observable

[Essential Statements 250–252](ESSENTIAL-STATEMENTS.md#from-iterable-to-observable) name three roles in a connection. [Follow Erik Meijer’s derivation in six steps](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md), then [run the station experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md#rxjs-experiment). The board and the phone both receive Bern. The board leaves before Basel. At the end both connections are closed. **Which reader heard the ending?**

## Composable Behaviors

[Essential Statements 253–255](ESSENTIAL-STATEMENTS.md#composable-behaviors) ask whether a familiar word helps us predict a new combination. Given `mergeAll`, `mergeMapAll` and `switchAll`, which teaching name is missing? [Build it in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/51e49b15c76e7969723d067277786966d33f229c/chapters/composable-behaviors.md#can-you-predict-the-missing-name), then [test the prediction in the course](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/829c252d507db0a1a788d12ca402174b7a9d18fa/lessons/composable-behaviors.md#worksheet). The [value-based](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/51e49b15c76e7969723d067277786966d33f229c/chapters/composable-behaviors.md#value-based-operators) and [time-based](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/51e49b15c76e7969723d067277786966d33f229c/chapters/composable-behaviors.md#time-based-operators) tables pair each original name with its proposed spelling.

[Essential Statements 256–257](ESSENTIAL-STATEMENTS.md#composable-behaviors) give the same table two uses. For **learning**, [start with `withLatestFrom`](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/5df22ff9f359d382fd212965b9e958ecb7654468/chapters/composable-behaviors.md#one-table-two-directions) and predict whether a language change updates a station display. For **construction**, [change the requirement](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/79cb72592afd9dd63800f6748ac7d3017d167235/lessons/composable-behaviors.md#read-the-table-in-both-directions) and decide whether the name needs `OnSource` or `OnAny`. Reveal the Behavior hint after making your prediction.

## Rediscovering insights

[Essential Statement 258](ESSENTIAL-STATEMENTS.md#rediscovering-insights) grew out of a search for a table. We remembered **Family, Policy and Parameterization**. Which repository held it? [Search those three words in RxJS Artifacts](https://netxpert.ch/rxjs-artifacts/#q=family+policy+parameterization) to find the four Flatten policies side by side.

## Tables and structured data

[Essential Statement 259](ESSENTIAL-STATEMENTS.md#tables-and-structured-data) connects two ways to explore a policy. [Compare the four Flatten policies](https://netxpert.ch/rxjs-artifacts/#q=family+policy+parameterization) to see which one keeps only the latest Branch. In the [Machine-Readable Knowledge Inventory](https://github.com/hansschenker/rxjs-artifacts/blob/main/data/inventory.json), follow `startHere.operator` to look up the same policy by name.

## Dependent Generators and Higher-Order Observables

[Essential Statements 260–262](ESSENTIAL-STATEMENTS.md#dependent-generators-and-higher-order-observables) start with three departure days. If you leave on day 2, which return days can you choose? [Derive the six valid pairs in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/0777d790403b9a7512aac5e94d1f53ad8de08ff2/chapters/dependent-generators.md), then [pause the course experiment at 15 ms](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6292dbb965a9581399de3d42f9cdb6a014aec2d4/lessons/dependent-generators.md#worksheet). Two policies deliver `(2,2)` at 25 ms. Which one can still deliver `(1,3)` at 30 ms?

## Pattern Matching in TypeScript

[Essential Statements 263–265](ESSENTIAL-STATEMENTS.md#pattern-matching-in-typescript) ask what a tick means when the counter is paused. [Read the four transitions in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/55b7edaa9067687796caaf6a73421eac38ec3640/chapters/pattern-matching.md), then [run the RxJS experiment in the course](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6b8508737f45e44327361498896e5743f3720e67/lessons/pattern-matching.md). Add `reset` to the action type. Which two decisions does TypeScript ask you to make?

## From FP101x to RxJS

[Essential Statements 266–268](ESSENTIAL-STATEMENTS.md#from-fp101x-to-rxjs) connect Erik Meijer’s Haskell exercises to the design of an RxJS pipeline. [Read the book companion](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/dd1736dae6a51f39dd55f86c90f2d2aea774e93a/chapters/fp101.md) and [try the course worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/82c14f5448b67ba8f759116e2ff5b6c41a8cf3e4/lessons/fp101.md#worksheet). A gate and an auditor both see ticket 2 at 3 ms. The scanner fails at 6 ms. Which reader has already received an answer?

## Fold as Abstracted Recursion and Function Composition

[Essential Statements 269–271](ESSENTIAL-STATEMENTS.md#fold-as-abstracted-recursion-and-function-composition) connect the recursive structure of a list to a stream of functions. [Derive the fold](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/cf20cdbe0d4fbe8b59b99bb29b40d00080ef1bbe/chapters/fold-composition.md) and [try the four readers](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e25a97f70ef618c6679ea19550b70aafb4eb28ba/lessons/fold-composition.md#worksheet). Start with 3. The source sends `+1` and then `×2`. Why does one reader see 8 and another 7? Can you keep a reusable function and get 8?

## Fold — Abstracted Recursion

[Essential Statements 272–274](ESSENTIAL-STATEMENTS.md#fold--abstracted-recursion) follow a running total from a Haskell list to a stream of values. [Derive the update rule](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/c15ed12d97b20426d9b66d658250a12cf6e802c3/chapters/fold-abstracted-recursion.md) and [run the RxJS experiment](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a4493df9d08407ae9bb5226deb2cbec98f289993/lessons/fold-abstracted-recursion.md). With a seed of 0, both readers have calculated 15 when the fifth value arrives. Which reader can show it before the source completes?

## Curried RxJS OperatorFunctions

[Essential Statements 275–277](ESSENTIAL-STATEMENTS.md#curried-rxjs-operatorfunctions) connect a reusable setting to a question about execution. [Compare the two forms of `scan`](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/92696cb7c2a67e5b5764426ed58f8988cf269d12/chapters/curried-operator-functions.md). Both accounts can use the same update rule. Does that mean two readers also share a running count? [Join the second reader at 2 ms](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6562d0d99b82dd0e71c6c0b0da94f36aed87524c/lessons/curried-operator-functions.md#worksheet) and move `take(2)` across `share()`.

## Configuration Composition and Operator Composition

[Essential Statements 278–280](ESSENTIAL-STATEMENTS.md#configuration-composition-and-operator-composition) ask why one shared display can remember more than another. [Compare one configured `shareReplay` with two chained operators](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/630d2111f5423aa10bbad26d2a70d51337416a4f/chapters/configuration-composition.md). Then [give both buffers room for one value](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/da052f0dd5175c8bc96f51ca122045ab37eddc96/lessons/configuration-composition.md#worksheet). If both displays close at 6 ms, why does one source still send d at 7 ms?

## Functional RxJS Programming

[Essential Statements 281–283](ESSENTIAL-STATEMENTS.md#functional-rxjs-programming) follow [five levels of construction](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2708289ef55d45625a68c3560601f71e5f03acce/chapters/functional-rxjs-programming.md#specification--five-levels-of-construction) from a pure rule to an application workflow. Compare `replayWhileObserved(1)` with `replayKeepConnected(10)`. What has the name already decided? [Try the station worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e2d987696e99e7144c98674c4d2ae138b41d8f0b/lessons/functional-rxjs-programming.md#worksheet) and explain why a Bern result can still arrive after the user types Basel.

## TSDoc for Functional RxJS Operators

[Essential Statement 284](ESSENTIAL-STATEMENTS.md#tsdoc-for-functional-rxjs-operators) asks what you can learn by hovering over an operator. [Read the principle in the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/4f1c3721255106eed62cb689f48f3194283aa7dc/chapters/tsdoc-for-functional-rxjs-operators.md#essential-statement), then [try the worksheet](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/3b966dd9aff73e20d586fa45b6f75e26322ac1f9/lessons/tsdoc-for-functional-rxjs-operators.md#worksheet). When the last reader leaves a live feed, which of `replayWhileObserved(1)` and `replayKeepConnected(1)` keeps collecting values?

## Currying as a Design Strategy

[Essential Statement 285](ESSENTIAL-STATEMENTS.md#currying-as-a-design-strategy) connects [partial application](GLOSSARY.md#partial-application) to a practical choice. The author saves `mergeMap(load)` as `mergeMapLoad`. A dashboard can then use `loadThreeAtOnce` directly. [Read the book](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/b70fd8a3ec58239b1bb8dd80c2c6f429cd4b6f82/chapters/currying-as-a-design-strategy.md#essential-statement) or [predict when a fourth request can start](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6e8097dd8b5edd40fce7cf2c3460063e424f89fa/lessons/currying-as-a-design-strategy.md#worksheet).
