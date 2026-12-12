# The path of a write

How one request becomes recorded events, a reply and a stream message. The same domain runs in the web's mock mode; there the log is `localStorage` and the bus is a `BroadcastChannel`.

```mermaid
sequenceDiagram
  participant C as Client (web or curl)
  participant R as apps/api route table
  participant K as @sidequest/domain kernel
  participant L as EventLog (memory, Postgres later)
  participant S as GET /api/events clients
  C->>R: POST /api/... with Authorization Bearer token or role key
  R->>K: session.fanIdForToken, or a role key from ACCESS_KEYS
  R->>R: parse params, query and body with the contracts' Zod schemas
  R->>K: app.(slice).(command)(actor, input)
  Note over K: one command at a time (the queue)
  K->>L: all() since the last fold, then reduce every slice
  K->>K: decide(state, ctx, actor, input) returns events, result or error
  K->>L: append(events) assigns seq and at
  K->>K: reduce the stored events into the cached state
  K-)S: subscribers get the batch, each public event becomes one SseMessage
  alt the decision carries an error
    K-->>R: rejects with DomainError(code), after its events are recorded
    R-->>C: status per code and the error body
  else
    K-->>R: result
    R-->>C: 200 and the result JSON
  end
```

- A route whose domain function doesn't exist yet answers `501 { error: { code: 'not_implemented' } }`.
- The stream sends `id: <seq>` and `data: <SseMessage JSON>`, with no `event:` line. A client resumes with `Last-Event-ID`.
