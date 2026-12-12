# &lt;Domain&gt;

<!--
The shape of every domain spec in docs/specs/ (the first one is auth.md). Copy this file to
docs/specs/<domain>.md, keep the numbered headings in this order, and replace every <…>
(written &lt;…&gt; outside backticks, so search for both).
Domain-specific sections go between §2 and "Events"; number the rest after them.
Delete a section only when it truly has nothing, and say so in one line instead of leaving it empty.
Labels in docs are English; names match the code (modules, subjects, tables) so they can be grepped.

Diagrams: no section of their own. Every section with a flow, a state or a structure carries its
Mermaid diagram inline, titled with the question it answers. At least:
- the request path of the main use case (sequenceDiagram): gateway, module, schema, outbox,
  consumers; ->> synchronous, -) asynchronous, -->> the reply, the transaction as a Note over;
- the states of each entity with a lifecycle (stateDiagram-v2), every transition labelled with
  its command or event;
- the schema (erDiagram) in Packaging and data;
- any rule with branches (flowchart TD, yes/no diamonds ending in outcomes).
-->

Status: **proposed** in #&lt;spec issue&gt;'s PR; accepted when it merges. #&lt;issue&gt; implements it (&lt;the module, the gateway routes, the packages&gt;).

- **Product decisions:** &lt;the decisions in #&lt;issue&gt;&gt;. Decided by `<github login>`, &lt;YYYY-MM-DD&gt; („&lt;their words, verbatim&gt;”). Each one maps to a section in the decision trace (link it once the sections are numbered: `#<n>-decision-trace`).
- **Technical decisions:** decided by &lt;the spec's author&gt;, &lt;YYYY-MM-DD&gt;, and reviewed in its PR. The hard-to-reverse ones are ADRs: &lt;links&gt;.
- **What is read, not measured:** &lt;external behaviour taken from documentation; the implementing issue verifies it&gt;.
- **The old app:** the old app's &lt;domain&gt;, read in its code. It shows what users need. It is not copied (see What we drop from the old app).

## 1. Terms

| Term | Meaning here |
|---|---|
| &lt;term&gt; | &lt;one line; the code's name in backticks&gt; |

## 2. Actors and audiences

&lt;Who uses this domain (staff roles, webhooks, the public API, other modules) and through which gateway audience (`/api/v1/staff`, …).&gt;

## 3. &lt;Domain section&gt;

&lt;One section per part of the domain: its rules, its states, its flows. Each gets the diagram that answers its question (see Diagrams below).&gt;

## &lt;n&gt;. Events

&lt;The module&gt; publishes through its outbox to JetStream (#14). Other modules keep the copies they need, updated from these events, instead of asking synchronously (ADR 0002).

| Subject | Payload (besides the envelope) | Consumers |
|---|---|---|
| `<domain>.<entity>.<fact>.v1` | &lt;fields&gt; | &lt;modules; **reports**, when a report needs it&gt; |

**Consumed:** &lt;the subjects from other modules this one listens to, and what it does with each (a local copy, an effect)&gt;.

**Request-reply subjects** (gateway → &lt;module&gt;): &lt;one per route or query&gt;.

- **Reports:** every event a report needs is listed above with `reports` as a consumer. Reports never read this schema (ADR 0002).

## &lt;n&gt;. HTTP routes

| Route | Audience | Permission | Request-reply subject |
|---|---|---|---|
| `GET /api/v1/staff/<…>` | staff | `<key>` | `<domain>.<…>.v1` |

Add columns the domain needs (auth.md adds "Pending session ok").

## &lt;n&gt;. Error codes

| HTTP | `code` | When |
|---|---|---|
| &lt;status&gt; | `<code>` | &lt;when&gt; |

## &lt;n&gt;. Verification (what #&lt;issue&gt; tests)

- [ ] &lt;an observable behaviour, checked on the real stack: a request and its response, an event and its effect, a refusal&gt;

## &lt;n&gt;. Packaging and data

- **Which host:** &lt;`core`, or its own process&gt;. ADR 0002: a module gets its own process only by one of five criteria. Go through all five and say which holds, or that none does:
  1. a different load profile;
  2. isolating an external integration or a failure;
  3. another runtime or language;
  4. a different security exposure;
  5. a different release cadence.
- **Its data:** its own Postgres schema `<domain>`, written only by this module. &lt;Anything it must read outside its schema, and why.&gt;
- **Seed:** what its seed (`pnpm local:seed`) creates: invented, plausible and rich data (`@example.test`, `+40700000xxx`), covering every state.

**What does &lt;module&gt; keep in its schema?**

```mermaid
erDiagram
  entity ||--o{ other : "relation"
```

## &lt;n&gt;. Open points

Each point has a default that this spec already uses, so the implementation can start without waiting.

| # | Point | Default in this spec | Who decides | By |
|---|---|---|---|---|
| 1 | &lt;question&gt; | &lt;what is built meanwhile&gt; | &lt;owner, or a later spec&gt; | &lt;phase or event&gt; |

## &lt;n&gt;. What we drop from the old app, and why

| The old app | Here | Why |
|---|---|---|
| &lt;what the old app does&gt; | &lt;what we do instead, or "Dropped"&gt; | &lt;the reason, from its code or the owner&gt; |

## &lt;n&gt;. Decision trace

| # | Decision (decided by `<github login>`, &lt;YYYY-MM-DD&gt;) | Where |
|---|---|---|
| 1 | &lt;the decision, short&gt; | &lt;the section or ADR&gt; |
