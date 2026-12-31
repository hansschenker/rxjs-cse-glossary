# Essential statements

[Home](README.md) · [A–Z](GLOSSARY.md) · [Short forms](SHORT-FORMS.md) · [Topics](TOPICS.md) · [Operators](OPERATORS.md) · [Statements](ESSENTIAL-STATEMENTS.md) · [Repositories](SOURCES.md)

285 statements for revisiting the ideas behind the glossary. Each statement links to a glossary term and further reading. Entries marked “Discussion” preserve the wording of our conversations. The others come from the linked project texts, with formatting normalized.

[Functions and event sources](#functions-and-event-sources) · [What moves and what stays the same](#what-moves-and-what-stays-the-same) · [Structure and behavior](#structure-and-behavior) · [Time, state and lifetime](#time-state-and-lifetime) · [From intention to construction](#from-intention-to-construction) · [What counts as evidence](#what-counts-as-evidence) · [What minimal compositions reveal](#what-minimal-compositions-reveal) · [Putting the pieces together](#putting-the-pieces-together) · [Policies as explicit decisions](#policies-as-explicit-decisions) · [Pipelines and workflows](#pipelines-and-workflows) · [Abstraction and composition](#abstraction-and-composition) · [RxJS Observable as a communication protocol](#rxjs-observable-as-a-communication-protocol) · [Time, latency and concurrency](#time-latency-and-concurrency) · [Communication and composition](#communication-and-composition) · [Teaching an operator](#teaching-an-operator) · [The LINQ heritage of RxJS](#the-linq-heritage-of-rxjs) · [Messaging in the Large and in the Small](#messaging-in-the-large-and-in-the-small) · [The Whispering Game](#the-whispering-game) · [Three levels of uniformity in RxJS](#three-levels-of-uniformity-in-rxjs) · [Messages and Signals in Reactive Computation](#messages-and-signals-in-reactive-computation) · [The Three Responsibilities of Reactive Communication](#the-three-responsibilities-of-reactive-communication) · [Origins of Control Signals](#origins-of-control-signals) · [RxJS Operator Responsibilities](#rxjs-operator-responsibilities) · [Knowledge for humans and LLMs](#knowledge-for-humans-and-llms) · [Changing perspective without losing context](#changing-perspective-without-losing-context) · [Understanding parameters through observation](#understanding-parameters-through-observation) · [Functional Reactive Programming](#functional-reactive-programming) · [Snapshot and hold](#snapshot-and-hold) · [Hold and integral](#hold-and-integral) · [Reactive values and transformations](#reactive-values-and-transformations) · [Order and structure](#order-and-structure) · [Continuous time, Behaviors and Event Streams](#continuous-time-behaviors-and-event-streams) · [Property-based testing and invariants](#property-based-testing-and-invariants) · [Learning from first principles](#learning-from-first-principles) · [Fallback operator family](#fallback-operator-family) · [Operator consolidation](#operator-consolidation) · [Behavioral extension](#behavioral-extension) · [Stable Core, Open Behavior](#stable-core-open-behavior) · [Clean abstraction](#clean-abstraction) · [Discovery, design and verification](#discovery-design-and-verification) · [Family, strategy, parameter and invariants](#family-strategy-parameter-and-invariants) · [Policy types](#policy-types) · [Responsibility areas](#responsibility-areas) · [Operator composition](#operator-composition) · [Reactive Computation](#reactive-computation) · [The Topology of Reactive Computation](#the-topology-of-reactive-computation) · [Lessons from Matthew Podwysocki on early Rx](#lessons-from-matthew-podwysocki-on-early-rx) · [Unification and composition](#unification-and-composition) · [Computational movement and topology](#computational-movement-and-topology) · [What the RxJS examples teach](#what-the-rxjs-examples-teach) · [Time, Motion and State in Reactive Computation](#time-motion-and-state-in-reactive-computation) · [Four questions about operator behavior](#four-questions-about-operator-behavior) · [Concurrency, Backpressure and Distribution in Reactive Computation](#concurrency-backpressure-and-distribution-in-reactive-computation) · [Communication, Computation and Composition in RxJS](#communication-computation-and-composition-in-rxjs) · [The Algebra of Reactive Computation](#the-algebra-of-reactive-computation) · [Continuations and Reactive Computation](#continuations-and-reactive-computation) · [Operator Composition and Continuations](#operator-composition-and-continuations) · [Event, Callback and Resource Adapters](#event-callback-and-resource-adapters) · [Making behavior explicit in operator names](#making-behavior-explicit-in-operator-names) · [Practical RxJS Operator Naming Scheme](#practical-rxjs-operator-naming-scheme) · [From business intention to verified behavior](#from-business-intention-to-verified-behavior) · [Reactive messaging](#reactive-messaging) · [The Structure of Reactive Values](#the-structure-of-reactive-values) · [Static Coordination](#static-coordination) · [Richard Bird and the Theory of Lists](#richard-bird-and-the-theory-of-lists) · [The Algebra Already Implemented in RxJS](#the-algebra-already-implemented-in-rxjs) · [Theme-Based Teaching of RxJS](#theme-based-teaching-of-rxjs) · [Martin Odersky and the Reactive Manifesto](#martin-odersky-and-the-reactive-manifesto) · [Branch connection and the start of work](#branch-connection-and-the-start-of-work) · [Principles of Reactive Programming in RxJS](#principles-of-reactive-programming-in-rxjs) · [Pict and RxJS](#pict-and-rxjs) · [RxJS as a DSL for Composing Reactive Computations](#rxjs-as-a-dsl-for-composing-reactive-computations) · [Concurrency Policies and their Scope](#concurrency-policies-and-their-scope) · [10 Rules for Functional Reactive Programming](#10-rules-for-functional-reactive-programming) · [Higher-Order Functions and Combinators](#higher-order-functions-and-combinators) · [Our Third Step](#our-third-step) · [Latency, Failure and Multiplicity](#latency-failure-and-multiplicity) · [The Symmetry of Success and Failure](#the-symmetry-of-success-and-failure) · [From Iterable to Observable](#from-iterable-to-observable) · [Composable Behaviors](#composable-behaviors) · [Rediscovering insights](#rediscovering-insights) · [Tables and structured data](#tables-and-structured-data) · [Dependent Generators and Higher-Order Observables](#dependent-generators-and-higher-order-observables) · [Pattern Matching in TypeScript](#pattern-matching-in-typescript) · [From FP101x to RxJS](#from-fp101x-to-rxjs) · [Fold as Abstracted Recursion and Function Composition](#fold-as-abstracted-recursion-and-function-composition) · [Fold — Abstracted Recursion](#fold--abstracted-recursion) · [Curried RxJS OperatorFunctions](#curried-rxjs-operatorfunctions) · [Configuration Composition and Operator Composition](#configuration-composition-and-operator-composition) · [Functional RxJS Programming](#functional-rxjs-programming) · [TSDoc for Functional RxJS Operators](#tsdoc-for-functional-rxjs-operators) · [Currying as a Design Strategy](#currying-as-a-design-strategy)

## Functions and event sources

**Functional Programming makes functions first-class citizens, enabling function composition.**

[First-class functions](GLOSSARY.md#first-class-functions) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-14.md)

**Reactive Extensions makes event sources first-class citizens, enabling event source composition.**

[First-class event sources](GLOSSARY.md#first-class-event-sources) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-14.md)

**A pipeable operator is a first-class function that takes one first-class event source and returns another.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-14.md?plain=1#L144)

**A function can be passed without being called. An Observable can be emitted without being subscribed to.**

[Event source](GLOSSARY.md#event-source) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-14.md?plain=1#L94)

**Define the behavior first. Supply a stream later. Subscribe when that dataflow should run.**

[Two levels of composition](GLOSSARY.md#two-levels-of-composition) · [rxjs-pointfree](https://github.com/hansschenker/rxjs-pointfree/blob/0b7b69a86ff7f741d95ba3656ce19e8394284a41/README.md?plain=1#L7)

## What moves and what stays the same

**Understand the computational problem before learning the library.**

[First Principles Thinking](GLOSSARY.md#first-principles-thinking) · [rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles/blob/44d094d3b2b13bd2b752a8b3e2a7f813d6e092bc/README.md?plain=1#L3)

**Learn the model, and the library begins to explain itself.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles/blob/44d094d3b2b13bd2b752a8b3e2a7f813d6e092bc/README.md?plain=1#L17)

**The domain can change. The RxJS machine stays the same.**

[Domain computation](GLOSSARY.md#domain-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L227)

**Parametricity separates the knowledge of values from the knowledge of how to process their sequence.**

[Parametricity](GLOSSARY.md#parametricity) · [rxjs-parametericity](https://github.com/hansschenker/rxjs-parametericity/blob/ac5709c354567dae5a2c4db0a7b0662d2efebca5/README.md?plain=1#L7)

**Separate the semantics of the transported value from the semantics of its reactive computation.**

[Reactive Parametricity Model (RPM)](GLOSSARY.md#reactive-parametricity-model-rpm) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-09.md?plain=1#L9)

**RxJS DNA is the set of composable reactive instructions from which an executing system produces behavior over time.**

[RxJS DNA](GLOSSARY.md#rxjs-dna) · [rxjs-dna](https://github.com/hansschenker/rxjs-dna/blob/c9681bc7e329bd8e1a50725ac983ce90f25d4354/README.md?plain=1#L9)

**Semantic naming reveals intention. Types reveal structure. Operators reveal behavior. Composition reveals architecture.**

[Semantic naming](GLOSSARY.md#semantic-naming) · [rxjs-clean-code](https://github.com/hansschenker/rxjs-clean-code/blob/bfc389e910e43623ab3e1aaa3042ffaf6b02f1a4/README.md?plain=1#L11)

**Intuition → Specification → Verification**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [rxjs-explained](https://github.com/hansschenker/rxjs-explained/blob/2cd2ad00fa15623d347c5dfd1d04461e5c5eefd7/README.md?plain=1#L11)

## Structure and behavior

**Topology gives structure. Family gives responsibility. Strategy gives behavior. Parameterization gives specialization.**

[First Principles Vocabulary](GLOSSARY.md#first-principles-vocabulary) · [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/README.md?plain=1#L11)

**Do not memorize isolated operator names. Learn the strategies that give rise to the operators.**

[Strategy Atlas](GLOSSARY.md#strategy-atlas) · [rxjs-55-strategies](https://github.com/hansschenker/rxjs-55-strategies/blob/709f827d5cbd2c6fdd6de2176d36786d407e3246/README.md?plain=1#L9)

**Count the streams supplied to the operation. Then ask what travels through them.**

[Reactive arity](GLOSSARY.md#reactive-arity) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/d87e9d5c2819d2dfccb904b5b8d25ebf882ab9a8/docs/CF-10.md?plain=1#L8)

**The type signature describes the structural possibilities of an operation. The reactive behavior describes what the operation actually does over time.**

[Reactive order](GLOSSARY.md#reactive-order) · [rxjs-algebra-of-operations](https://github.com/hansschenker/rxjs-algebra-of-operations/blob/468af57046c3650c731f09df1322317b8bde133a/README.md?plain=1#L29)

**The same topology can support several strategies.**

[Partial intention](GLOSSARY.md#partial-intention) · [rxjs-semantic-grammar](https://github.com/hansschenker/rxjs-semantic-grammar/blob/2b1787721373cf61a11d38eb7b23d2d4b38f0f2a/README.md?plain=1#L47)

**Structure tells us what can connect. Strategy describes the computation. Policy decides what happens when events compete. Parameters specialize the operation. Behavior tells us what to expect and what to observe over time.**

[Five Levels of Reactive Computation](GLOSSARY.md#five-levels-of-reactive-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-11.md?plain=1#L14)

**Behavior = Strategy + Policy + Parameterization**

[Behavior equation](GLOSSARY.md#behavior-equation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L175)

**A reactive element specifies a behavior. A reactive compound specifies the behavior of connected elements under an explicit execution contract.**

[Reactive Composition Algebra](GLOSSARY.md#reactive-composition-algebra) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-02.md?plain=1#L7)

**Decompose by responsibility. Connect by relationship. Construct by composition.**

[Reactive Responsibility Model (RRM)](GLOSSARY.md#reactive-responsibility-model-rrm) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-08.md?plain=1#L9)

**Batching = Boundary Control + Value Collection + Release.**

[Batch](GLOSSARY.md#batch) · [rxjs-rag](https://github.com/hansschenker/rxjs-rag/blob/adf3cc50a8c3719ce2932fe2782fbc39ec39eac6/docs/OP-12.md?plain=1#L7)

**Chunking = Boundary Control + Lifetime Creation + Live Delivery.**

[Chunk](GLOSSARY.md#chunk) · [rxjs-rag](https://github.com/hansschenker/rxjs-rag/blob/adf3cc50a8c3719ce2932fe2782fbc39ec39eac6/docs/OP-12.md?plain=1#L8)

## Time, state and lifetime

**Time tells us when a signal occurs. Causality tells us which change it depends on. Consistency tells us which combinations of observations are admissible.**

[Causality and Consistency](GLOSSARY.md#causality-and-consistency) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01.md?plain=1#L7)

**dt is measured. d is specified.**

[Specified and elapsed duration (RSN-T)](GLOSSARY.md#specified-and-elapsed-duration-rsn-t) · [rxjs-rsn](https://github.com/hansschenker/rxjs-rsn/blob/b54167af593ecc8bf3ca3ad37c95f5f43c3ba276/README.md?plain=1#L458)

**A discrete step gives us two questions. What does the workflow remember now? What, if anything, does it send onward?**

[Discrete Mathematical Foundations](GLOSSARY.md#discrete-mathematical-foundations) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-12.md?plain=1#L20)

**Operator = State Transition + Action Policy**

[Action policy](GLOSSARY.md#action-policy) · [rob-sn](https://github.com/hansschenker/rob-sn/blob/6368a16b1ef996ee5633d7e9e9c16f800be0e25c/README.md?plain=1#L35)

**What is remembered together with what arrived determines what must now be remembered and what must happen next.**

[Reactive Operator Behavior — Set Notation (ROB-SN)](GLOSSARY.md#reactive-operator-behavior-set-notation-rob-sn) · [rob-sn](https://github.com/hansschenker/rob-sn/blob/6368a16b1ef996ee5633d7e9e9c16f800be0e25c/README.md?plain=1#L3)

**An action list is ordered, not atomic.**

[Ordered action word](GLOSSARY.md#ordered-action-word) · [rob-sn](https://github.com/hansschenker/rob-sn/blob/6368a16b1ef996ee5633d7e9e9c16f800be0e25c/README.md?plain=1#L193)

**The pipeline is static. Its execution structure can be dynamic.**

[Runtime connection graph](GLOSSARY.md#runtime-connection-graph) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L51)

**Connection control operates upstream. Signals propagate downstream.**

[Upstream connection control](GLOSSARY.md#upstream-connection-control) · [rxjs-visual-grammar](https://github.com/hansschenker/rxjs-visual-grammar/blob/187fba23a6dc1a1a1208b49222207ff14b5fe55b/README.md?plain=1#L75)

**Local behavior belongs to a reactive element. Global behavior belongs to the connected elements, their ownership, execution relationships and environment.**

[Global Workflow Semantics](GLOSSARY.md#global-workflow-semantics) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-03.md?plain=1#L7)

**Feedback connects an observed consequence to a future reaction. Control uses that relationship to influence the behavior of a system toward a declared objective.**

[Feedback and Control Theory](GLOSSARY.md#feedback-and-control-theory) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-04.md?plain=1#L7)

**Activation, ownership and dependency are distinct responsibilities.**

[Reactive Lifetime Model](GLOSSARY.md#reactive-lifetime-model) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L19)

**An Observable description can survive the termination of its execution.**

[Termination](GLOSSARY.md#termination) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L242)

**Multiplicity counts values. Distribution counts consumers of one producer. Concurrency counts active units of work. A picture of three belts can easily make these three questions look like one.**

[Fundamental Dimensions of Computation](GLOSSARY.md#fundamental-dimensions-of-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-13.md?plain=1#L17)

**Keep computations pure. Make effects explicit. Compose both declaratively. Execute upon connection.**

[Effect operator](GLOSSARY.md#effect-operator) · [rxjs-effect](https://github.com/hansschenker/rxjs-effect/blob/93364c40196631da19c8bf55b797198ec297420d/README.md?plain=1#L5)

## From intention to construction

**The human provides the intention. The Knowledge Graph provides the understanding. The Agent provides the reasoning. RxJS provides the execution. Verification provides the confidence.**

[RxJS Construction Engine (CSE)](GLOSSARY.md#rxjs-construction-engine-cse) · [rxjs-cse](https://github.com/hansschenker/rxjs-cse/blob/b4a4b10efb857e15f063d50857380a1747e6a308/README.md)

**The Vocabulary defines what we can express. The Semantic Grammar defines how we recognize it. The Composition Grammar defines how we construct it.**

[RxJS Semantic Grammar (RSG)](GLOSSARY.md#rxjs-semantic-grammar-rsg) · [rxjs-semantic-grammar](https://github.com/hansschenker/rxjs-semantic-grammar/blob/2b1787721373cf61a11d38eb7b23d2d4b38f0f2a/README.md)

**BDD describes the intention. RIM captures the reactive meaning. The Knowledge Graph supplies the candidate solutions. The Agent composes the implementation.**

[Reactive Intention Model (RIM)](GLOSSARY.md#reactive-intention-model-rim) · [rxjs-rim](https://github.com/hansschenker/rxjs-rim/blob/70bef22a2fbfa2f6aba8565669f21e73be13f461/README.md?plain=1#L26)

**RIL is how intentions are constructed. RIM is the semantic object we want to construct.**

[Reactive Intention Language (RIL)](GLOSSARY.md#reactive-intention-language-ril) · [rxjs-rim](https://github.com/hansschenker/rxjs-rim/blob/70bef22a2fbfa2f6aba8565669f21e73be13f461/LINEAR-WORKFLOW.md?plain=1#L45)

**The decision answers what behavior is required. The realization answers which admissible RxJS construct implements it.**

[RxJS decision](GLOSSARY.md#rxjs-decision) · [rxjs-behavioral-language](https://github.com/hansschenker/rxjs-behavioral-language/blob/55fec7a21d1e2e4b0cdd1daf18e4b5bc2611c5ba/docs/typed-dsl.md?plain=1#L209)

**Vocabulary names. Grammar constructs. Semantics explains. Algebra composes. Verification validates.**

[Typed reactive vocabulary](GLOSSARY.md#typed-reactive-vocabulary) · [rxjs-ril](https://github.com/hansschenker/rxjs-ril/blob/700d03b2465624f7ccb48dbf4f3c13e65b6ee0fe/README.md?plain=1#L156)

**Semantic knowledge determines meaning. Structured Output constrains representation. CSE constructs behavior.**

[Structured Output (SO)](GLOSSARY.md#structured-output-so) · [rxjs-so](https://github.com/hansschenker/rxjs-so/blob/e5e48730277be60cfa81a46752eed355613b6b43/README.md?plain=1#L3)

**Valid structure is necessary, not sufficient, for meaning.**

[Wire schema](GLOSSARY.md#wire-schema) · [rxjs-so](https://github.com/hansschenker/rxjs-so/blob/e5e48730277be60cfa81a46752eed355613b6b43/docs/SO-02.md?plain=1#L9)

**Knowledge grounds the interpretation. The schema constrains its representation. Neither establishes semantic acceptance.**

[Grounded interpretation](GLOSSARY.md#grounded-interpretation) · [rxjs-so](https://github.com/hansschenker/rxjs-so/blob/e5e48730277be60cfa81a46752eed355613b6b43/docs/SO-04.md?plain=1#L11)

**A real evidence ID is not evidence of the correct behavior. A model inference is not an approved assumption.**

[Approved assumption](GLOSSARY.md#approved-assumption) · [rxjs-so](https://github.com/hansschenker/rxjs-so/blob/e5e48730277be60cfa81a46752eed355613b6b43/docs/SO-06.md?plain=1#L11)

**Describe the behavior independently of the technology that implements it.**

[Reactive Knowledge Unit (RKU)](GLOSSARY.md#reactive-knowledge-unit-rku) · [rxjs-rku](https://github.com/hansschenker/rxjs-rku/blob/4494e243bbf789bbc81b0a99f9bc440654816d3f/README.md?plain=1#L3)

**One knowledge model. Multiple perspectives. One canonical source.**

[Reactive Semantic Matrix (RSM)](GLOSSARY.md#reactive-semantic-matrix-rsm) · [rxjs-rsm](https://github.com/hansschenker/rxjs-rsm/blob/e45f3b8256e9f5c1db34e236e4a11fb1203a6410/README.md?plain=1#L2)

**One repository per knowledge responsibility. One central hub for navigation. Semantic hyperlinks connect the knowledge.**

[RxJS Knowledge Web](GLOSSARY.md#rxjs-knowledge-web) · [rxjs-knowledge-web](https://github.com/hansschenker/rxjs-knowledge-web/blob/ea82e937f48514016d4cfeb2ca3688820417dfcb/README.md?plain=1#L206)

## What counts as evidence

**Different constructions may implement the same intention, but equivalence is always relative to what we observe and the conditions under which we observe it.**

[Semantic Equivalence](GLOSSARY.md#semantic-equivalence) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-05.md?plain=1#L7)

**Correctness is not a property of an operator name. It is a relationship between an implementation, the intended behavior, the environment in which it executes and the observations that the requirement constrains.**

[Semantic Correctness and Verification](GLOSSARY.md#semantic-correctness-and-verification) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-06.md?plain=1#L7)

**Given these values flowing over time, which values should flow out, and when?**

[Marble Specification](GLOSSARY.md#marble-specification) · [rxjs-mdd](https://github.com/hansschenker/rxjs-mdd/blob/bb0bd3faa8b142d4b5df2fc94f55d3e2545177ab/README.md?plain=1#L19)

**Mealy describes transitions. LTL describes behaviors.**

[RxJS-LTL profile](GLOSSARY.md#rxjs-ltl-profile) · [rxjs-ltl](https://github.com/hansschenker/rxjs-ltl/blob/923f6e44ff07393133987565568e8af60cbb86aa/README.md?plain=1#L30)

**One behaviorally distinct STT row = one minimum test obligation.**

[Minimum test obligation](GLOSSARY.md#minimum-test-obligation) · [rxjs-mealy-to-testcase](https://github.com/hansschenker/rxjs-mealy-to-testcase/blob/42bfd359cf347af99f1301a7c283fa9f07b21840/README.md?plain=1#L27)

**A model predicts behavior. A runtime test observes behavior.**

[RxJS Formal Way](GLOSSARY.md#rxjs-formal-way) · [rxjs-formal-way](https://github.com/hansschenker/rxjs-formal-way/blob/9034dadb805bf0a6e45801e05f2d83cf7290eca3/docs/FORMAL-METHOD.md?plain=1#L15)

**The converter never silently invents missing machine semantics.**

[Convertible BDD](GLOSSARY.md#convertible-bdd) · [bdd-to-mealy](https://github.com/hansschenker/bdd-to-mealy/blob/30ab9df5e060be0cd3f23a0300f66866168ffdc4/README.md?plain=1#L62)

**Analyze formally. Document behaviorally.**

[Documentation from Mealy](GLOSSARY.md#documentation-from-mealy) · [rxjs-from-mealy-to-documentation-claude](https://github.com/hansschenker/rxjs-from-mealy-to-documentation-claude/blob/248cf6f096c6e150cf78df629d2849869b583a22/README.md?plain=1#L21)

## What minimal compositions reveal

**Decomposition reveals the primitives. Composition reveals their expressive power.**

[Operator decomposition (H1)](GLOSSARY.md#operator-decomposition-h1) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-01.md?plain=1#L64)

**Selecting one value answers “how many?” Ending the subscription answers “until when?”**

[Early normal completion](GLOSSARY.md#early-normal-completion) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-06.md?plain=1#L14)

**The last map connects first and projects last.**

[The lift abstraction](GLOSSARY.md#the-lift-abstraction) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-14.md?plain=1#L29)

**Removing a name from our vocabulary and removing work from an execution are separate decisions.**

[Implementation minimalism](GLOSSARY.md#implementation-minimalism) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-16.md?plain=1#L108)

**In our attempt to reduce RxJS to its minimum, we considerably expanded our understanding of RxJS.**

[RxJS Minimal](GLOSSARY.md#rxjs-minimal) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/README.md?plain=1#L42)

## Putting the pieces together

**We started by asking how values move through RxJS. We discovered that understanding RxJS requires understanding what starts, what changes, what remembers, what interacts, what stops and who is responsible for it all.**

[Conceptual Foundations (CF)](GLOSSARY.md#conceptual-foundations-cf) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-01-15-INSIGHTS.md?plain=1#L381)

**The Knowledge Web connects our repositories. The Glossary connects our concepts.**

[RxJS Knowledge Web](GLOSSARY.md#rxjs-knowledge-web) · [Discussion · rxjs-knowledge-web](https://github.com/hansschenker/rxjs-knowledge-web/blob/ea82e937f48514016d4cfeb2ca3688820417dfcb/README.md#repository-index)

**Knowledge can be collected quickly. Understanding grows through reflection, experimentation and discovery.**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [Discussion · rxjs-explained](https://github.com/hansschenker/rxjs-explained/blob/2cd2ad00fa15623d347c5dfd1d04461e5c5eefd7/README.md#approach)

**Variance tells us which types fit. A behavioral test tells us whether the replacement keeps the workflow’s promise.**

[Behavioral rewrite](GLOSSARY.md#behavioral-rewrite) · [rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-18.md?plain=1#L159)

**Sometimes the complexity of a concept lies in the way it is expressed. A better expression reveals the simplicity of the underlying idea.**

[The lift abstraction](GLOSSARY.md#the-lift-abstraction) · [Discussion · rxjs-minimal](https://github.com/hansschenker/rxjs-minimal/blob/f18247bc705d6c10e439af94b02d5f7c9e4ced1b/docs/MIN-18.md#a-functional-rewrite-without-this)

**Choose mental models from nature whose inherent relationships reveal the structure and behavior of the abstract concept.**

[RxJS DNA](GLOSSARY.md#rxjs-dna) · [Discussion · rxjs-dna](https://github.com/hansschenker/rxjs-dna/blob/c9681bc7e329bd8e1a50725ac983ce90f25d4354/README.md#1-instructions-and-expression)

**In teaching humans how to understand RxJS, we are simultaneously developing the knowledge required for an AI agent to reason about RxJS and construct reactive workflows autonomously.**

[Human–LLM Collaborative Knowledge Engineering](GLOSSARY.md#human-llm-collaborative-knowledge-engineering) · [Discussion · rxjs-cse](https://github.com/hansschenker/rxjs-cse/blob/b4a4b10efb857e15f063d50857380a1747e6a308/README.md#why-this-project-exists)

**The ability to explain reactive computation does not guarantee the ability to construct a correct reactive workflow. Correctness requires independent verification against the original intention.**

[Independent verification](GLOSSARY.md#independent-verification) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-06.md?plain=1#L127)

## Policies as explicit decisions

**A termination policy must define what may still start, what may still finish, what must be cancelled and what the observer shall receive.**

[Termination](GLOSSARY.md#termination) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-15.md?plain=1#L372)

**Composition determines where a policy applies. Execution reveals its consequences. Independent verification establishes whether those consequences satisfy the original intention.**

[Independent verification](GLOSSARY.md#independent-verification) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-15.md?plain=1#L440)

## Pipelines and workflows

**A pipeline organizes processing steps. A workflow coordinates tasks to fulfill a user intention.**

[Workflow](GLOSSARY.md#workflow) · [Discussion · rxjs-cse](https://github.com/hansschenker/rxjs-cse/blob/b4a4b10efb857e15f063d50857380a1747e6a308/README.md#the-ultimate-idea)

## Abstraction and composition

**Abstraction reduces the diversity of what we need to understand while increasing the diversity of what we can construct.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-inspired](https://github.com/hansschenker/rxjs-inspired/blob/c8540b1081bdfab62758896d33735fe12fac5f6e/README.md#1-the-quest-to-find-commonality)

## RxJS Observable as a communication protocol

**Reactive computation begins with a communication protocol between a producer and a consumer.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L13)

**An application can react to an external event, make an internal request and publish the result. Each exchange has its own initiator.**

[Interactive computation](GLOSSARY.md#interactive-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L24)

**In interactive computation, the consumer requests the next value. In reactive computation, the producer delivers the next value when it is available.**

[Reactive computation](GLOSSARY.md#reactive-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L30)

**Push determines who initiates communication. Scheduling determines when scheduled communication takes place.**

[Fundamental Dimensions of Computation](GLOSSARY.md#fundamental-dimensions-of-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L151)

**An interface defines which communications are possible. A protocol defines which sequences of communications are permissible.**

[Notification protocol (RSN)](GLOSSARY.md#notification-protocol-rsn) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L163)

**Abstraction allows us to discover relationships between concepts that appear unrelated at the application level.**

[Abstraction](GLOSSARY.md#abstraction) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L198)

**The direction of value communication is reversed by duality. The consumer's ability to withdraw from communication is preserved.**

[Duality](GLOSSARY.md#duality) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L202)

## Time, latency and concurrency

**The Observable protocol is independent of a clock. Every Observable execution unfolds over time.**

[Temporal Semantics](GLOSSARY.md#temporal-semantics) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L227)

**A scheduler determines when scheduled work can run. A concurrency policy determines which computations may be active together.**

[Scheduling and clocks (sched)](GLOSSARY.md#scheduling-and-clocks-sched) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L262)

**Latency measures how long one request takes to receive a response. Concurrency describes how many requests are in flight at the same time.**

[Request latency](GLOSSARY.md#request-latency) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L270)

**Latency creates an opportunity for overlap. The arrival of competing work and the admission policy determine whether that opportunity becomes concurrency.**

[Overlapping lifetimes](GLOSSARY.md#overlapping-lifetimes) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L286)

## Communication and composition

**RxJS operators compose because they share a communication protocol. They differ because they implement different communication policies.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L300)

**Operator composition determines which participant receives which communication and therefore which behavior is activated.**

[Composition](GLOSSARY.md#composition) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L355)

**An RxJS Observable is a composable description of a push-based communication relationship between a producer and a consumer, governed by a protocol of value notifications, termination notifications and subscription lifetime.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L398)

**An Observable execution manifests itself as a temporally ordered sequence of notifications governed by the Observable communication protocol.**

[Execution](GLOSSARY.md#execution) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L400)

**The communication protocol establishes what is permissible. The operator policies determine what is intended. Composition expresses how these intentions cooperate. Execution reveals what actually happens over time.**

[Conceptual Foundations (CF)](GLOSSARY.md#conceptual-foundations-cf) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L404)

## Teaching an operator

**API documentation teaches us how to use an operator. Conceptual documentation teaches us why the operator exists and how we could have discovered it ourselves.**

[Conceptual operator documentation](GLOSSARY.md#conceptual-operator-documentation) · [rxjs-docs](https://github.com/hansschenker/rxjs-docs/blob/3f237b6b29241153d6bcb022c2e79910e7428616/README.md?plain=1#L7)

## The LINQ heritage of RxJS

**LINQ provided the computational vocabulary. Rx extended that vocabulary to reactive sequences. RxJS brought this computational model into the JavaScript world.**

[Language Integrated Query](GLOSSARY.md#language-integrated-query) · [rxjs-dna](https://github.com/hansschenker/rxjs-dna/blob/c9681bc7e329bd8e1a50725ac983ce90f25d4354/README.md?plain=1#L212)

## Messaging in the Large and in the Small

**Messaging in the Large connects distributed systems. Messaging in the Small connects computational responsibilities within a system.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#interactive-and-reactive-computation)

**RxJS brings the architectural principles of message-driven distributed systems into the composition of a single application.**

[Architectural composition](GLOSSARY.md#architectural-composition) · [Discussion · rxjs-cse-plan](https://github.com/hansschenker/rxjs-cse-plan/blob/cb05b12ec0bde54d07598e6b0626df620ac2f510/README.md#three-levels-of-composition)

**RxJS is a language for composing communication relationships between computational responsibilities.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles/blob/44d094d3b2b13bd2b752a8b3e2a7f813d6e092bc/README.md#rxjs-as-a-reactive-computation-model)

**The architectural principles of message-driven computation are largely independent of the physical distance between the communicating participants.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-inspired](https://github.com/hansschenker/rxjs-inspired/blob/c8540b1081bdfab62758896d33735fe12fac5f6e/README.md?plain=1#L180)

## The Whispering Game

**The Apple Conveyor makes the movement of values visible. The Whispering Game makes the responsibility for their movement visible.**

[Whispering Game](GLOSSARY.md#whispering-game) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L83)

**Every intermediate participant is a Consumer of the preceding computation and a Producer for the succeeding computation.**

[Source–Sink Duality](GLOSSARY.md#source-sink-duality) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L67)

**In RxJS, communication is sustained by the participants themselves. Every participant contributes to the computation and governs the continuation of communication.**

[Reactive Responsibility Model (RRM)](GLOSSARY.md#reactive-responsibility-model-rrm) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#what-if-a-whisperer-changes-nothing)

**A participant needs to understand only what to do with the story received. The composition of all participants determines what ultimately becomes of the story.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#the-whispering-game)

**The composition of participants preserves the communication structure of an individual participant.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L98)

**The story evolves. The communication protocol remains invariant. The composition determines the behavior.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L77)

**RxJS provides a composable Message Transport and Transformation System connecting Producers and Consumers through a common communication protocol.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#every-whisperer-is-both-receiver-and-sender)

**RxJS composes global behavior from local processing responsibilities connected through a common communication protocol.**

[Global Workflow Semantics](GLOSSARY.md#global-workflow-semantics) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#four-whisperers-one-operator)

**The business story travels through the system. Each participant contributes a local responsibility. Their composition realizes the global business intention.**

[Workflow](GLOSSARY.md#workflow) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#every-whisperer-is-both-receiver-and-sender)

**The Producer introduces the business story. The reactive workflow develops the story. The Consumer turns the resulting story into an observable effect in the outside world.**

[Effect](GLOSSARY.md#effect) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#every-whisperer-is-both-receiver-and-sender)

**RxJS provides the machinery of communication and computation. The user provides the imagination, intention and business meaning.**

[Domain computation](GLOSSARY.md#domain-computation) · [rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md?plain=1#L120)

**One indication of deepening understanding is the spontaneous recognition of familiar abstract structures in seemingly unrelated situations.**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-16.md#7-provenance-and-limits)

## Three levels of uniformity in RxJS

**RxJS achieves its expressive power by introducing uniformity at three fundamental levels of reactive computation — communication, computation and execution.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles/blob/44d094d3b2b13bd2b752a8b3e2a7f813d6e092bc/README.md#rxjs-as-a-reactive-computation-model)

**Uniformity of abstractions enables diversity of implementations and multiplicity of compositions.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-inspired](https://github.com/hansschenker/rxjs-inspired/blob/c8540b1081bdfab62758896d33735fe12fac5f6e/README.md#1-the-quest-to-find-commonality)

## Messages and Signals in Reactive Computation

**Messages communicate what flows through a reactive computation. Signals coordinate how that computation behaves.**

[Control Source](GLOSSARY.md#control-source) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-19.md?plain=1#L263)

**An Observable can transport both Messages and Signals using the same communication protocol.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-19.md?plain=1#L265)

**Reactive Programming is the functional composition of information processing and communication coordination over time.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-19.md?plain=1#L267)

## The Three Responsibilities of Reactive Communication

**Data Messages convey information. Control Signals coordinate computation. Lifecycle Signals govern participation in computation.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-19.md?plain=1#L269)

## Origins of Control Signals

**A parameter specifies a rule. An event activates it.**

[Parameterization](GLOSSARY.md#parameterization) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-19.md?plain=1#L271)

## RxJS Operator Responsibilities

**Classify an operator by the decision it makes. Classify an event by what its receiver does with it.**

[Semantic role](GLOSSARY.md#semantic-role) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-20.md?plain=1#L242)

## Knowledge for humans and LLMs

**What serves the human as a knowledge overview serves the LLM as knowledge compression.**

[First Principles Vocabulary](GLOSSARY.md#first-principles-vocabulary) · [Discussion · rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md?plain=1#L76)

**Humans and LLMs can share the same knowledge representation while making different use of it.**

[Human–LLM Collaborative Knowledge Engineering](GLOSSARY.md#human-llm-collaborative-knowledge-engineering) · [Discussion · rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md?plain=1#L78)

## Changing perspective without losing context

**A good knowledge representation should allow the reader to change the perspective without losing the context.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md#one-table-two-uses)

## Understanding parameters through observation

**A parameter becomes understandable when we can observe how changing it changes behavior.**

[Parameterization](GLOSSARY.md#parameterization) · [Discussion · rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary/blob/b32cb148a7f4f19d14043057c40de082d0714f66/family-strategy-parameter/README.md#for-humans-an-overview)

## Functional Reactive Programming

**Functional Programming makes functions first-class values. Functional Reactive Programming makes change over time a first-class value.**

[Functional Reactive Programming](GLOSSARY.md#functional-reactive-programming) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L756)

**An Observable makes an entire sequence of potential future occurrences available for composition before any of those occurrences have happened.**

[First-class event sources](GLOSSARY.md#first-class-event-sources) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L758)

## Snapshot and hold

**SNAPSHOT turns what is currently true into something that happens. HOLD turns something that happened into what is currently true.**

[Functional Reactive Programming](GLOSSARY.md#functional-reactive-programming) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L760)

## Hold and integral

**HOLD remembers the latest value. INTEGRAL remembers the accumulated effect of a value over time.**

[INTEGRAL (FRP)](GLOSSARY.md#integral-frp) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L762)

## Reactive values and transformations

**An Observable makes a reactive sequence a first-class value. An Operator makes a reactive transformation a first-class value.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L764)

**We can compose reactive computations by connecting reactive values or by composing the transformations between them.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L766)

## Order and structure

**In a static reactive structure, values flow through predetermined computational relationships. In a dynamic reactive structure, values can determine the computational relationships themselves.**

[Dynamic Combinator](GLOSSARY.md#dynamic-combinator) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L433)

**Higher-order Observables make computations available as values. Higher-order flattening operators make those computations participants in the execution.**

[Flattening](GLOSSARY.md#flattening) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-15.md?plain=1#L128)

**Order describes what flows. Structure describes what can change.**

[Structure](GLOSSARY.md#structure) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-15.md?plain=1#L152)

## Continuous time, Behaviors and Event Streams

**A Behavior describes what is true at any given time. An Event Stream describes what happens at particular times. A clock determines when we observe the former.**

[Behavior (FRP)](GLOSSARY.md#behavior-frp) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L768)

## Property-based testing and invariants

**An example describes what should happen in a particular execution. An invariant describes what must remain true across executions.**

[Invariant](GLOSSARY.md#invariant) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L772)

**The reactive computation describes how values evolve over time. The invariant describes what must remain true while they evolve.**

[Reactive Verification Model](GLOSSARY.md#reactive-verification-model) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L774)

**A reactive computation can arrive at the correct final state through an incorrect sequence of intermediate states.**

[Diamond glitch](GLOSSARY.md#diamond-glitch) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L776)

**When behavior over time becomes a first-class value, behavior over time also becomes a first-class subject of verification.**

[Property-based testing](GLOSSARY.md#property-based-testing) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L778)

## Learning from first principles

**The deeper we understand the principles of reactive computation, the fewer individual operator behaviors we need to memorize.**

[First Principles Thinking](GLOSSARY.md#first-principles-thinking) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-21.md?plain=1#L780)

## Fallback operator family

**A fallback is a policy that determines what to provide when a computation cannot provide an acceptable result.**

[Error &amp; Recovery (ERR)](GLOSSARY.md#error-recovery-err) · [Discussion · rxjs-operator-toolbox](https://github.com/hansschenker/rxjs-operator-toolbox/blob/cfc8fbdf5ccad35aa717185b98cbf3151e4ce71f/fallback/README.md#essential-statements)

**Operator families emerge when we recognize a common responsibility behind different reactive behaviors.**

[Operator Family Diagram (OFD)](GLOSSARY.md#operator-family-diagram-ofd) · [Discussion · rxjs-operator-toolbox](https://github.com/hansschenker/rxjs-operator-toolbox/blob/cfc8fbdf5ccad35aa717185b98cbf3151e4ce71f/fallback/README.md#essential-statements)

## Operator consolidation

**A new behavioral variation does not necessarily require a new abstraction. It may require only a new parameterization.**

[Parameterization](GLOSSARY.md#parameterization) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#operator-consolidation)

**Reducing the vocabulary of a system does not require reducing its expressive power.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#operator-consolidation)

## Behavioral extension

**An operator family should define the boundaries of a behavior, not the limits of its possible variations.**

[Operator Family Diagram (OFD)](GLOSSARY.md#operator-family-diagram-ofd) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#behavioral-extension)

**A well-designed behavioral abstraction allows users to extend its capabilities without extending its vocabulary.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#behavioral-extension)

**Parameterization turns a predefined behavior into a reusable abstraction; extensibility turns it into a platform for new behaviors.**

[Parameterization](GLOSSARY.md#parameterization) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#behavioral-extension)

## Stable Core, Open Behavior

**The number of core operators remains constant, while the number of supported behaviors remains extensible.**

[Behavior equation](GLOSSARY.md#behavior-equation) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#stable-core-open-behavior)

**The core defines what is fundamental. Extensions define what is possible.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#stable-core-open-behavior)

**A mature abstraction grows in capabilities without growing in vocabulary.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#stable-core-open-behavior)

**Keep the algebra stable and the behavioral space open.**

[Policy Algebra](GLOSSARY.md#policy-algebra) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#stable-core-open-behavior)

## Clean abstraction

**Clean Code reduces the complexity of an implementation. Clean Abstraction reduces the complexity of using that implementation.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#clean-abstraction)

**The Open–Closed Principle applied to a reactive operator algebra means keeping its fundamental operations stable while allowing their behaviors to evolve.**

[Policy Algebra](GLOSSARY.md#policy-algebra) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#clean-abstraction)

## Discovery, design and verification

**An abstraction is discovered by recognizing what remains invariant when everything else varies.**

[Invariant](GLOSSARY.md#invariant) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#discovery-design-and-verification)

**Do not decide in advance how many abstractions a system needs. Discover them through the analysis of its behaviors.**

[First Principles Thinking](GLOSSARY.md#first-principles-thinking) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#discovery-design-and-verification)

**The structure is discovered. Its representation is designed. Its correctness is verified.**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/docs/DESIGN-PHILOSOPHY.md#discovery-design-and-verification)

## Family, strategy, parameter and invariants

**A family names the decision. A strategy says how to make it. A parameter supplies the rule or limit. An invariant tells us what must remain true when the inputs change.**

[Invariant](GLOSSARY.md#invariant) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#essential-statement)

## Policy types

**A Policy Type makes the behavioral choices of an operator visible before we read its implementation.**

[Policy](GLOSSARY.md#policy) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#read-the-policy-type-as-a-question)

## Responsibility areas

**A Responsibility Area tells us where to look. A Family tells us what to do. A Policy tells us how to do it. A Parameter tells us under which conditions. An Invariant tells us what must always hold.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-07-RESPONSIBILITY-AREAS.md#essential-statement)

## Operator composition

**An operator defines local behavior. Its position in a workflow determines which events it can observe and which behavior it can influence.**

[Pipeline](GLOSSARY.md#pipeline) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-08-OPERATOR-COMPOSITION.md#essential-statements)

**Understanding the components of a system is the beginning. Understanding their relationships is what allows us to predict the behavior of the system.**

[Topology](GLOSSARY.md#topology) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-08-OPERATOR-COMPOSITION.md#essential-statements)

**A reactive workflow is the composition of individual operator responsibilities to fulfill a common intention.**

[Reactive workflow composition](GLOSSARY.md#reactive-workflow-composition) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-08-OPERATOR-COMPOSITION.md#essential-statements)

**Different application domains expose different reactive problems, but the underlying reactive computation model remains the same.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-operator-redesign](https://github.com/hansschenker/rxjs-operator-redesign/blob/24e6efe3065e297fd402531843c2773d50e80f63/research/RD-08-OPERATOR-COMPOSITION.md#essential-statements)

## Reactive Computation

**Values determine what we compute. Temporal relationships determine when we compute. Events drive the computation.**

[Reactive computation](GLOSSARY.md#reactive-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-23.md#essential-statement)

## The Topology of Reactive Computation

**Reactive computations advance along lines, enter and leave branches, return through loops, distribute through splits and converge through joins.**

[Topology](GLOSSARY.md#topology) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-24.md#essential-statements)

**In a reactive Loop, the result of a computation can determine the next computation.**

[Feedback](GLOSSARY.md#feedback) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-24.md#essential-statements)

**The data moves forward. The continuation information feeds back.**

[Recursive feedback](GLOSSARY.md#recursive-feedback) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-24.md#essential-statements)

## Lessons from Matthew Podwysocki on early Rx

**The Observable unifies the representation of event-based and asynchronous computations.**

[Unifying Async Model](GLOSSARY.md#unifying-async-model) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

**Making event sources first-class citizens makes reactive computation composable.**

[First-class event sources](GLOSSARY.md#first-class-event-sources) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

**The lifetime of a computation can itself be specified by another computation.**

[Lifetime boundary](GLOSSARY.md#lifetime-boundary) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

**A common representation makes sources interchangeable and reactive workflows independently testable.**

[Independent verification](GLOSSARY.md#independent-verification) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

**The purpose of a reactive abstraction is to preserve the intention of the programmer.**

[Reactive Intention Model (RIM)](GLOSSARY.md#reactive-intention-model-rim) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

**LINQ made collections queryable. Rx made events and asynchronous operations queryable over time.**

[Language Integrated Query](GLOSSARY.md#language-integrated-query) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/01-history-and-evolution.md#what-the-two-examples-teach-us)

## Unification and composition

**The Observable unifies. The Operator composes. Together they turn fragmented asynchronous programming models into a common model of reactive computation.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/03-rx-net.md#what-did-rx-contribute)

## Computational movement and topology

**Follow one result to understand movement. Follow the connections to understand who shares the work.**

[Topology](GLOSSARY.md#topology) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/04-first-principles.md#three-requests-or-six)

## What the RxJS examples teach

**An operator can only react to the events that reach it.**

[Admission control](GLOSSARY.md#admission-control) · [Discussion · rxjs-examples](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#which-edit-cancels-a-search)

**The expressive power of RxJS lies in the number of different computational behaviors that can be constructed from a small set of composable abstractions.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-examples](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#one-source-many-behaviors)

**The domain changes. The reactive computation model remains the same.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-examples](https://github.com/hansschenker/rxjs-examples/blob/7f03671b43c2fe8985481342d33f9c407060ee6d/README.md#essential-statements)

## Time, Motion and State in Reactive Computation

**Time becomes composable when it becomes a value.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

**A frame determines when we observe. Elapsed time determines how far we move.**

[Time–value pair](GLOSSARY.md#time-value-pair) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

**Cancellation decides which future values can arrive. State decides where the next movement begins.**

[Cancellation](GLOSSARY.md#cancellation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

**A command changes the conditions of a computation. Its history determines the current state.**

[State recurrence](GLOSSARY.md#state-recurrence) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

**The same reactive state can be observed by different consumers at different frequencies.**

[Distribution](GLOSSARY.md#distribution) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

**The domain can change. The reactive machine stays the same.**

[Domain computation](GLOSSARY.md#domain-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-25.md#essential-statements)

## Four questions about operator behavior

**An operator's behavior is fully understood only when we know what it emits, what it remembers, what it controls, and what happens when execution ends.**

[Reactive Knowledge Unit (RKU)](GLOSSARY.md#reactive-knowledge-unit-rku) · [Discussion · rxjs-rku](https://github.com/hansschenker/rxjs-rku/blob/4494e243bbf789bbc81b0a99f9bc440654816d3f/README.md#card-contract)

## Concurrency, Backpressure and Distribution in Reactive Computation

**Asynchronicity creates possibilities. Coordination determines behavior.**

[Coordination (COO)](GLOSSARY.md#coordination-coo) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-26.md#essential-statements)

**A concurrency limit tells us how many jobs may run. It says nothing about how many jobs are waiting.**

[Concurrency limits (max)](GLOSSARY.md#concurrency-limits-max) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-26.md#essential-statements)

**Backpressure makes the readiness of the consumer relevant to the progress of the producer.**

[Backpressure](GLOSSARY.md#backpressure) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-26.md#essential-statements)

**Identical output sequences can conceal fundamentally different consumption behaviors.**

[Trace equivalence](GLOSSARY.md#trace-equivalence) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-26.md#essential-statements)

**CSP makes communication a means of synchronization. RxJS makes communication a means of composition.**

[Communicating Sequential Processes (CSP)](GLOSSARY.md#communicating-sequential-processes) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-26.md#essential-statements)

## Communication, Computation and Composition in RxJS

**A Communication Channel separates the production of information from the consumption of information.**

[Communication channel](GLOSSARY.md#communication-channel) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-27.md#essential-statements)

**Communication enables independently operating components to cooperate.**

[Reactive Computation Model](GLOSSARY.md#reactive-computation-model) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-27.md#essential-statements)

**A Channel provides the means of communication. A Protocol establishes the rules of communication.**

[RxJS Observable as a Communication Protocol](GLOSSARY.md#observable-communication-protocol) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-27.md#essential-statements)

**A Message carries information. A Channel transports information. A Computation processes information.**

[Apple Conveyor](GLOSSARY.md#apple-conveyor) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-27.md#essential-statements)

**Reactive computation emerges when the reception of a message triggers a computation that can itself produce further messages.**

[Reactive computation](GLOSSARY.md#reactive-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-27.md#essential-statements)

## The Algebra of Reactive Computation

**An algebra defines what can be constructed. Its laws define what can be transformed.**

[Reactive Composition Algebra](GLOSSARY.md#reactive-composition-algebra) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-28.md#essential-statements)

**Two reactive computations are equivalent only with respect to the behavior we choose to observe.**

[Semantic Equivalence](GLOSSARY.md#semantic-equivalence) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-28.md#essential-statements)

**Composition can reveal behavioral differences that remain invisible in isolation.**

[Distinguishing context](GLOSSARY.md#distinguishing-context) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-28.md#essential-statements)

**A transformation is safe when it preserves the required behavior in every permitted context.**

[Congruence](GLOSSARY.md#congruence) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-28.md#essential-statements)

**Algebra gives us the ability to reason about reactive computations before executing them.**

[Algebra of Reactive Computation](GLOSSARY.md#algebra-of-reactive-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-28.md#essential-statements)

## Continuations and Reactive Computation

**A continuation represents the future of a computation.**

[Continuation](GLOSSARY.md#continuation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#essential-statements)

**A communication channel connects computations. A continuation connects computational steps.**

[Communication channel](GLOSSARY.md#communication-channel) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#essential-statements)

**CSP coordinates the progress of computations. The Continuation Monad composes their remaining work.**

[Continuation Monad](GLOSSARY.md#continuation-monad) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#essential-statements)

**A continuation describes what happens next. Synchronization determines when it may happen.**

[Continuation-passing style](GLOSSARY.md#continuation-passing-style) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#essential-statements)

**Reactive computation emerges when the arrival of a value activates a continuation within a composed computational structure.**

[Reactive computation](GLOSSARY.md#reactive-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#essential-statements)

## Operator Composition and Continuations

**Function composition connects functions. Continuation composition connects the futures of computations.**

[Function composition](GLOSSARY.md#function-composition) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#operator-composition-and-continuations)

**The Observable describes a potential computation. The Operator determines how that computation continues.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#operator-composition-and-continuations)

**pipe() composes the structure of a reactive computation. Subscription establishes its operational connections.**

[Description algebra](GLOSSARY.md#description-algebra) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#operator-composition-and-continuations)

**Reactive computations are composed forwards, connected backwards and executed forwards.**

[Three phases of Reactive Computation](GLOSSARY.md#three-phases-of-reactive-computation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#operator-composition-and-continuations)

**The arrival of a value activates the remaining computation according to the strategies established by its operators.**

[Continuation](GLOSSARY.md#continuation) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-29.md#operator-composition-and-continuations)

## Event, Callback and Resource Adapters

**An adapter determines how external activity enters reactive computation, what is shared, and what remains active when the consumer leaves.**

[Connection plan](GLOSSARY.md#connection-plan) · [Discussion · rxjs-rag](https://github.com/hansschenker/rxjs-rag/blob/adf3cc50a8c3719ce2932fe2782fbc39ec39eac6/docs/SRC-02.md#what-does-a-second-connection-start)

## Making behavior explicit in operator names

**Map creates the Branches. All flattens the Branches. The strategy determines how the Branches coexist.**

[mergeMapAll](GLOSSARY.md#mergemapall) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2f5fba02647a0bfef3187c9d57335c7792dd4be8/chapters/04-first-principles.md#where-did-all-go-in-mergemap)

## Practical RxJS Operator Naming Scheme

**A well-designed operator name makes implicit behavior explicit, reveals the expected input form and enables the programmer to predict the behavior before consulting the documentation.**

[Practical RxJS Operator Naming Scheme](GLOSSARY.md#practical-rxjs-operator-naming-scheme) · [Discussion · rxjs-operator-renaming](https://github.com/hansschenker/rxjs-operator-renaming/blob/c8f5d44e2f2184c5be88e60abb2e41dde95ee74c/practical-naming.md#essential-statement)

## From business intention to verified behavior

**The human describes the intention. The system discovers the reactive meaning. The Construction Engine constructs the computation. RxJS executes it. Independent verification establishes confidence.**

[RxJS Construction Engine (CSE)](GLOSSARY.md#rxjs-construction-engine-cse) · [Discussion · rxjs-cse](https://github.com/hansschenker/rxjs-cse/blob/b4a4b10efb857e15f063d50857380a1747e6a308/GOAL.md#essential-statement)

## Reactive messaging

**A message can arrive twice, appear once, and still appear too early. Reactive correctness requires the right values, in the right order, at the right time.**

[Semantic Correctness and Verification](GLOSSARY.md#semantic-correctness-and-verification) · [Discussion · rxjs-cse](https://github.com/hansschenker/rxjs-cse/blob/b4a4b10efb857e15f063d50857380a1747e6a308/acceptance/AAT-01.md#essential-statement)

## The Structure of Reactive Values

**Reactive Computation determines how a system reacts. Reactive Architecture determines whether it remains responsive when circumstances change. RxJS provides the language for expressing these reactions.**

[Reactive architecture](GLOSSARY.md#reactive-architecture) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-30.md#essential-statements)

**Message-driven communication gives a Reactive System its form. Elasticity and resilience provide the means to preserve responsiveness. Responsiveness creates value for users. Maintainability and extensibility create value for developers.**

[Structure of Reactive Values](GLOSSARY.md#structure-of-reactive-values) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/39783dcddd016f76ffef7d701bdf76e37bb33079/docs/CF-30.md#essential-statements)

## Static Coordination

**Coordination determines which values belong together, when they become available, and when the computation is finished.**

[Coordination (COO)](GLOSSARY.md#coordination-coo) · [Discussion · rxjs-rag](https://github.com/hansschenker/rxjs-rag/blob/adf3cc50a8c3719ce2932fe2782fbc39ec39eac6/docs/SRC-04.md#two-inputs-five-results)

## Richard Bird and the Theory of Lists

**Richard Bird showed how programs can be calculated from the algebra of lists. Our ambition is to discover how reactive workflows can be calculated from the algebra of Observable Sequences.**

[Algebra of Reactive Computation](GLOSSARY.md#algebra-of-reactive-computation) · [Discussion · rxjs-algebra-of-programming](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/6d7a943879fdb596ac586a963d27cd34184a8a95/chapters/ALG-09.md#essential-statement)

## The Algebra Already Implemented in RxJS

**An operator expresses a behavior. An algebra expresses the relationships between behaviors.**

[Reactive Composition Algebra](GLOSSARY.md#reactive-composition-algebra) · [Discussion · rxjs-algebra-of-programming](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#essential-statements)

**The implementation of RxJS reveals how operators are constructed. The algebra of RxJS reveals how reactive programs can be calculated.**

[Operator decomposition (H1)](GLOSSARY.md#operator-decomposition-h1) · [Discussion · rxjs-algebra-of-programming](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#essential-statements)

**Richard Bird calculated programs over lists. Our ambition is to calculate reactive programs over values moving through time.**

[Algebra of Reactive Computation](GLOSSARY.md#algebra-of-reactive-computation) · [Discussion · rxjs-algebra-of-programming](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/fe5064da70fcf994f58aaa9022e2815978f887a1/chapters/ALG-10.md#essential-statements)

## Theme-Based Teaching of RxJS

**Teach the theme first, the strategy second and the operator last.**

[Strategy before implementation](GLOSSARY.md#strategy-before-implementation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#essential-statements)

**An operator is a concrete expression of a more general computational idea.**

[Realization](GLOSSARY.md#realization) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#essential-statements)

**Learning RxJS becomes easier when we discover the small number of fundamental ideas behind its large vocabulary of operators.**

[First Principles Thinking](GLOSSARY.md#first-principles-thinking) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/aa960f3190050ce5fb2be3355883bdb60e582cbf/lessons/09-theme-based-teaching.md#essential-statements)

## Martin Odersky and the Reactive Manifesto

**Functional Programming makes computations composable. Reactive Programming makes reactions composable. Reactive Systems make cooperating components responsive under changing conditions.**

[Reactive Programming](GLOSSARY.md#reactive-programming) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#essential-statements)

**RxJS provides the language for expressing how a computation reacts. The Reactive Manifesto describes the qualities we expect from the system in which that computation participates.**

[Structure of Reactive Values](GLOSSARY.md#structure-of-reactive-values) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#essential-statements)

**The ability to react is a computational capability. The ability to remain responsive is an architectural achievement.**

[Reactive architecture](GLOSSARY.md#reactive-architecture) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a011f00f5c84cfadb6115cb7f0ba13c9ed9a977b/lessons/CF-30-odersky.md#essential-statements)

## Branch connection and the start of work

**The flattening strategy determines when a Branch is connected. The source creation strategy determines when its underlying work begins.**

[Connection](GLOSSARY.md#connection) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/21434707b3c1173cab3e621bf0cf56e3d9e4605a/lessons/earthquakes.md#essential-statement)

## Principles of Reactive Programming in RxJS

**Teach the decision first. Derive the operators that express it. Then change one condition and ask the learner to predict the first visible difference.**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/672e4e1c81c83501cd4bc81d7d54eb1d38540495/lessons/principles.md#essential-statement)

## Pict and RxJS

**Pict is a DSL for composing pictures. RxJS is a DSL for composing reactive computations. Together, they allow us to describe pictures whose composition evolves over time.**

[RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl) · [Discussion · rxjs-animations](https://github.com/hansschenker/rxjs-animations/blob/503d50ffdd140a368437c0813fcb4e7b678180af/README.md#essential-statement)

## RxJS as a DSL for Composing Reactive Computations

**RxJS is a domain-specific language for describing, composing and executing reactive computations.**

[RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#essential-statements)

**The Observable is the fundamental expression of the language. Operators provide its vocabulary. Composition gives the program its structure. Execution reveals its behavior.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#essential-statements)

**Learning RxJS means learning how to express reactive intentions through the composition of computational behaviors.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/03bdbea982065604cf4f30d75a264cf437d8b4fb/lessons/rxjs-as-a-dsl.md#essential-statements)

## Concurrency Policies and their Scope

**An operator tells us how a reactive computation behaves. Its position in the workflow determines which part of the computation it controls.**

[Topology](GLOSSARY.md#topology) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/6d00d3510639b776df4fd953dabe6a1a630842b2/docs/CF-31.md#essential-statements)

**A concurrency policy is fully specified only when we know which computations compete with one another.**

[Flattening policy](GLOSSARY.md#flattening-policy) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/6d00d3510639b776df4fd953dabe6a1a630842b2/docs/CF-31.md#essential-statements)

**The most effective way to teach reactive programming is to keep the business problem familiar while progressively changing the reactive decisions.**

[Intuition → Specification → Verification](GLOSSARY.md#intuition-specification-verification) · [Discussion · rxjs-cf](https://github.com/hansschenker/rxjs-cf/blob/6d00d3510639b776df4fd953dabe6a1a630842b2/docs/CF-31.md#essential-statements)

## 10 Rules for Functional Reactive Programming

**Functional programming makes the transformation of values explicit. Reactive programming additionally makes their coordination over time explicit.**

[Functional Reactive Programming](GLOSSARY.md#functional-reactive-programming) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/8e6618c55d1a3eb95bb4bf1a954114856d81a9d7/lessons/06-functional-reactive-programming.md#essential-statements)

**A fresh subscription gives a computation the opportunity to start again. An immutable state transition preserves what has already happened.**

[Subscription-local state](GLOSSARY.md#subscription-local-state) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/8e6618c55d1a3eb95bb4bf1a954114856d81a9d7/lessons/06-functional-reactive-programming.md#essential-statements)

**Business functions describe what a value means. RxJS operators describe how values participate in a computation.**

[Domain delegation](GLOSSARY.md#domain-delegation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/8e6618c55d1a3eb95bb4bf1a954114856d81a9d7/lessons/06-functional-reactive-programming.md#essential-statements)

## Higher-Order Functions and Combinators

**Higher-order functions allow us to parameterize behavior.**

[Parameterization](GLOSSARY.md#parameterization) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/70b40c3658b2dbb5b384a4512514764e4ba9d865/lessons/higher-order-functions-and-combinators.md#essential-statements)

**Combinators allow us to construct behavior through composition.**

[Combinator](GLOSSARY.md#combinator) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/70b40c3658b2dbb5b384a4512514764e4ba9d865/lessons/higher-order-functions-and-combinators.md#essential-statements)

**An embedded DSL emerges when we provide a vocabulary of domain-specific building blocks and combinators for composing them.**

[RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/70b40c3658b2dbb5b384a4512514764e4ba9d865/lessons/higher-order-functions-and-combinators.md#essential-statements)

## Our Third Step

**The first step teaches us how RxJS works. The second step teaches us what RxJS provides. The third step teaches us how to reason with RxJS.**

[First Principles Thinking](GLOSSARY.md#first-principles-thinking) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/833b2731b4bab5af9491ffc1578abfa5b33fd33d/lessons/our-third-step.md#essential-statements)

**The objective of the third step is to discover the principles that transform reactive intentions into correct reactive computations.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/833b2731b4bab5af9491ffc1578abfa5b33fd33d/lessons/our-third-step.md#essential-statements)

**The ultimate test of understanding is the ability to derive a solution to a problem we have never encountered before.**

[Knowledge reuse](GLOSSARY.md#knowledge-reuse) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/833b2731b4bab5af9491ffc1578abfa5b33fd33d/lessons/our-third-step.md#essential-statements)

## Latency, Failure and Multiplicity

**A Future abstracts over the latency and possible failure of a computation.**

[Request latency](GLOSSARY.md#request-latency) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/f3910523cc2b3e975e20c61b053375602cf1a6d7/lessons/future-promise-observable.md#essential-statements)

**An Observable extends this abstraction to sequences of values over time.**

[Multiplicity](GLOSSARY.md#multiplicity) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/f3910523cc2b3e975e20c61b053375602cf1a6d7/lessons/future-promise-observable.md#essential-statements)

**Multiplicity introduces the need for explicit composition and concurrency policies.**

[Flattening policy](GLOSSARY.md#flattening-policy) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/f3910523cc2b3e975e20c61b053375602cf1a6d7/lessons/future-promise-observable.md#essential-statements)

## The Symmetry of Success and Failure

**recover is the failure-side counterpart of map.**

[MAP (FRP)](GLOSSARY.md#map-frp) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/0bd980b6113bfe6e5d5d8d82433ed0738ac8a8ce/lessons/future-promise-observable.md#essential-statements-on-success-and-failure)

**recoverWith is the failure-side counterpart of flatMap.**

[BIND (FRP)](GLOSSARY.md#bind-frp) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/0bd980b6113bfe6e5d5d8d82433ed0738ac8a8ce/lessons/future-promise-observable.md#essential-statements-on-success-and-failure)

**Successful computation and failure recovery share the same fundamental composition patterns.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/0bd980b6113bfe6e5d5d8d82433ed0738ac8a8ce/lessons/future-promise-observable.md#essential-statements-on-success-and-failure)

## From Iterable to Observable

**Observable establishes the connection.**

[Connection](GLOSSARY.md#connection) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md#essential-statements)

**Observer defines how notifications are received.**

[Observable / Observer](GLOSSARY.md#observable-observer) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md#essential-statements)

**Subscription provides control over the lifetime of the connection.**

[Lifetime control](GLOSSARY.md#lifetime-control) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a526f57d292eb8b22cfd7dbefce1ee7551b34b40/lessons/iterable-to-observable.md#essential-statements)

## Composable Behaviors

**Every operator name should make its constituent behaviors and policies explicit.**

[Operator decomposition (H1)](GLOSSARY.md#operator-decomposition-h1) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/829c252d507db0a1a788d12ca402174b7a9d18fa/lessons/composable-behaviors.md#essential-statements)

**Learn the base behaviors once. Understand their combinations everywhere.**

[Knowledge reuse](GLOSSARY.md#knowledge-reuse) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/829c252d507db0a1a788d12ca402174b7a9d18fa/lessons/composable-behaviors.md#essential-statements)

**The vocabulary of operator names should reflect the compositional nature of RxJS itself.**

[Composition](GLOSSARY.md#composition) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/829c252d507db0a1a788d12ca402174b7a9d18fa/lessons/composable-behaviors.md#essential-statements)

**An operator name can become a compositional specification of its behavior.**

[Practical RxJS Operator Naming Scheme](GLOSSARY.md#practical-rxjs-operator-naming-scheme) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/5df22ff9f359d382fd212965b9e958ecb7654468/chapters/composable-behaviors.md#learning-and-construction)

**Learn the basic behaviors once. Derive the operators from their composition.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/79cb72592afd9dd63800f6748ac7d3017d167235/lessons/composable-behaviors.md#learning-and-construction)

## Rediscovering insights

**A valuable insight should be as easy to rediscover as it was difficult to discover.**

[Intention-driven navigation](GLOSSARY.md#intention-driven-navigation) · [Discussion · rxjs-artifacts](https://github.com/hansschenker/rxjs-artifacts/blob/ff350251ead01a5b429b55f948abb1baf25682cd/README.md#essential-statement)

## Tables and structured data

**Humans condense knowledge into tables to recognize relationships. Machines condense knowledge into structured data to retrieve and compose relationships.**

[Human–LLM Collaborative Knowledge Engineering](GLOSSARY.md#human-llm-collaborative-knowledge-engineering) · [Discussion · rxjs-artifacts](https://github.com/hansschenker/rxjs-artifacts/blob/42d4306a532c7d55e35248da54285b492ec2840a/data/README.md#essential-statement)

## Dependent Generators and Higher-Order Observables

**A dependent generator is a computation whose description is derived from a value produced by an earlier computation.**

[BIND (FRP)](GLOSSARY.md#bind-frp) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/0777d790403b9a7512aac5e94d1f53ad8de08ff2/chapters/dependent-generators.md#essential-statements)

**Higher-order Observables provide the structure for dependent reactive computations. Flattening operators determine their execution policy.**

[Higher-order computation](GLOSSARY.md#higher-order-computation) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/0777d790403b9a7512aac5e94d1f53ad8de08ff2/chapters/dependent-generators.md#essential-statements)

**Haskell List Comprehensions compose dependent generators over sequences. RxJS extends this idea with explicit control over time, concurrency and cancellation.**

[Flattening policy](GLOSSARY.md#flattening-policy) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6292dbb965a9581399de3d42f9cdb6a014aec2d4/lessons/dependent-generators.md#essential-statements)

## Pattern Matching in TypeScript

**Pattern matching makes the behavioral rules of a function visible in its definition.**

[Transition function (T)](GLOSSARY.md#transition-function-t) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/55b7edaa9067687796caaf6a73421eac38ec3640/chapters/pattern-matching.md#essential-statements)

**An exhaustive pattern match turns a state transition table into a compiler-checked executable specification.**

[State Transition Table (STT)](GLOSSARY.md#state-transition-table-stt) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/55b7edaa9067687796caaf6a73421eac38ec3640/chapters/pattern-matching.md#essential-statements)

**RxJS determines how values flow over time. Pattern matching determines how a computation responds to the values that arrive.**

[Reactive computation](GLOSSARY.md#reactive-computation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6b8508737f45e44327361498896e5743f3720e67/lessons/pattern-matching.md#essential-statements)

## From FP101x to RxJS

**Functional programming teaches us how to compose computations. Reactive programming extends composition to computations evolving over time.**

[Functional Programming](GLOSSARY.md#functional-programming) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/dd1736dae6a51f39dd55f86c90f2d2aea774e93a/chapters/fp101.md#essential-statements)

**Recursion describes how a computation progresses. Termination describes when it has enough information to stop.**

[Termination](GLOSSARY.md#termination) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/dd1736dae6a51f39dd55f86c90f2d2aea774e93a/chapters/fp101.md#essential-statements)

**Understanding the mathematical structure of a computation enables us to derive, compose, specify and verify its reactive behavior.**

[Verification obligation](GLOSSARY.md#verification-obligation) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/82c14f5448b67ba8f759116e2ff5b6c41a8cf3e4/lessons/fp101.md#essential-statements)

## Fold as Abstracted Recursion and Function Composition

**Fold is structural recursion abstracted into a reusable higher-order function.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/cf20cdbe0d4fbe8b59b99bb29b40d00080ef1bbe/chapters/fold-composition.md#essential-statements)

**The recursive structure determines how a computation progresses. The supplied operations determine what it computes.**

[ST-03 — Accumulate / Fold](GLOSSARY.md#st-03-accumulate-fold) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/cf20cdbe0d4fbe8b59b99bb29b40d00080ef1bbe/chapters/fold-composition.md#essential-statements)

**Function composition combines two functions into a new function. Folding over composition combines an entire sequence of functions into a new function.**

[Function composition](GLOSSARY.md#function-composition) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e25a97f70ef618c6679ea19550b70aafb4eb28ba/lessons/fold-composition.md#essential-statements)

## Fold — Abstracted Recursion

**Fold is abstracted recursion. It separates the recursive structure of a computation from the computation-specific operations.**

[ST-03 — Accumulate / Fold](GLOSSARY.md#st-03-accumulate-fold) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/c15ed12d97b20426d9b66d658250a12cf6e802c3/chapters/fold-abstracted-recursion.md#essential-statements)

**Scan is a fold that makes the evolution of its accumulated state observable.**

[Release policy](GLOSSARY.md#release-policy) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/a4493df9d08407ae9bb5226deb2cbec98f289993/lessons/fold-abstracted-recursion.md#essential-statements)

**Reactive state management is the incremental folding of values arriving over time.**

[State recurrence](GLOSSARY.md#state-recurrence) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/c15ed12d97b20426d9b66d658250a12cf6e802c3/chapters/fold-abstracted-recursion.md#essential-statements)

## Curried RxJS OperatorFunctions

**A factory chooses the settings. An operator transforms a source. A subscription starts observing the result.**

[Pipeable operator](GLOSSARY.md#pipeable-operator) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/92696cb7c2a67e5b5764426ed58f8988cf269d12/chapters/curried-operator-functions.md#essential-statements)

**Currying makes a partially configured operator reusable. One JavaScript call can supply all its settings at once.**

[Currying](GLOSSARY.md#currying) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/92696cb7c2a67e5b5764426ed58f8988cf269d12/chapters/curried-operator-functions.md#essential-statements)

**Reusing a function shares a decision. Sharing a stream shares an execution.**

[Shared execution](GLOSSARY.md#shared-execution) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/6562d0d99b82dd0e71c6c0b0da94f36aed87524c/lessons/curried-operator-functions.md#essential-statements)

## Configuration Composition and Operator Composition

**Configuration composition combines behavioral decisions into one operator. Operator composition combines operators into a new reactive computation.**

[Parameterization composition](GLOSSARY.md#parameterization-composition) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/630d2111f5423aa10bbad26d2a70d51337416a4f/chapters/configuration-composition.md#essential-statements)

**Currying allows behavioral decisions to be made independently and assembled incrementally.**

[Currying](GLOSSARY.md#currying) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/da052f0dd5175c8bc96f51ca122045ab37eddc96/lessons/configuration-composition.md#essential-statements)

**A configurable RxJS operator is a composition of behavioral policies expressed through a single OperatorFunction.**

[Behavior equation](GLOSSARY.md#behavior-equation) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/630d2111f5423aa10bbad26d2a70d51337416a4f/chapters/configuration-composition.md#essential-statements)

## Functional RxJS Programming

**Functional programming moves complexity into the construction of reusable abstractions so that application programming becomes simpler and more expressive.**

[Abstraction](GLOSSARY.md#abstraction) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2708289ef55d45625a68c3560601f71e5f03acce/chapters/functional-rxjs-programming.md#essential-statements)

**A well-designed operator name communicates the behavioral decisions already made. Its arguments communicate the decisions still open.**

[Semantic naming](GLOSSARY.md#semantic-naming) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/2708289ef55d45625a68c3560601f71e5f03acce/chapters/functional-rxjs-programming.md#essential-statements)

**The ultimate goal of functional RxJS programming is to describe reactive behavior by composing explicitly named, independently verifiable behaviors.**

[RxJS as a DSL](GLOSSARY.md#rxjs-as-a-dsl) · [Discussion · rxjs-deep-dive-course-gpt](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/e2d987696e99e7144c98674c4d2ae138b41d8f0b/lessons/functional-rxjs-programming.md#essential-statements)

## TSDoc for Functional RxJS Operators

**The operator name communicates intention. The type signature communicates structure. TSDoc communicates behavior.**

[Conceptual operator documentation](GLOSSARY.md#conceptual-operator-documentation) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/4f1c3721255106eed62cb689f48f3194283aa7dc/chapters/tsdoc-for-functional-rxjs-operators.md#essential-statement)

## Currying as a Design Strategy

**The operator author manages the complexity. The application developer expresses the intention.**

[Partial application](GLOSSARY.md#partial-application) · [Discussion · rxjs-deep-dive-book-gpt](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/b70fd8a3ec58239b1bb8dd80c2c6f429cd4b6f82/chapters/currying-as-a-design-strategy.md#essential-statement)
