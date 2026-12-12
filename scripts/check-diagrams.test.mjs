// Tests for check-diagrams.mjs: which drawn names must exist in the code, and the index rule.
import { describe, expect, test } from "vitest";
import {
  checkBlock,
  CONFIG,
  mermaidBlocks,
  normalizeRoute,
  unindexed,
} from "./check-diagrams.mjs";

const doc = (lines) =>
  ["# A flow", "", "```mermaid", ...lines, "```", "after"].join("\n");
const sources = {
  subject: new Set(["leads.lead.moved.v1"]),
  route: new Set(["/api/v1/staff/leads/{}"]),
  path: new Set(["packages/common"]),
  package: new Set(["@acme/common"]),
  host: new Set(["host: core"]),
};
const messages = (text, src = sources) =>
  mermaidBlocks(text)
    .flatMap((b) => checkBlock(b, src))
    .map((p) => [p.line, p.message]);

describe("the Mermaid blocks of a Markdown file", () => {
  test("each block, with the line number of its first diagram line", () => {
    const blocks = mermaidBlocks(
      doc(["sequenceDiagram", "  A->>B: hi"]) +
        "\n\n```mermaid\nflowchart LR\n```\n```js\nconst x = 1\n```",
    );
    expect(blocks).toEqual([
      { line: 4, lines: ["sequenceDiagram", "  A->>B: hi"], unclosed: false },
      { line: 10, lines: ["flowchart LR"], unclosed: false },
    ]);
  });
});

describe("names drawn in a diagram", () => {
  test("a subject that breaks the naming convention is reported, not skipped", () => {
    const text = doc([
      "sequenceDiagram",
      "  L-)N: lead.moved.v1",
      "  G->>L: leads.move.v1",
    ]);
    expect(messages(text)).toEqual([
      [
        5,
        'subject "lead.moved.v1" breaks the naming convention (docs/adr/0006): <domain>.<entity>.<fact>.vN, cmd.… or rpc.…',
      ],
      [
        6,
        'subject "leads.move.v1" breaks the naming convention (docs/adr/0006): <domain>.<entity>.<fact>.vN, cmd.… or rpc.…',
      ],
    ]);
  });

  test("known names pass: subjects, routes (any parameter name, or a prefix), paths, packages, hosts", () => {
    const text = doc([
      "sequenceDiagram",
      "  L-)N: leads.lead.moved.v1",
      "  W->>G: PATCH /api/v1/staff/leads/:leadId",
      "  W->>G: HTTPS /api/v1/staff",
      "  Note over L: packages/common and @acme/common in host: core",
    ]);
    expect(messages(text)).toEqual([]);
  });

  test("an unknown name fails at its own line, naming its kind", () => {
    const text = doc([
      "sequenceDiagram",
      "  L-)N: leads.lead.removed.v1",
      "  W->>G: GET /api/v1/staff/tasks",
      "  Note over L: packages/contracts in host: billing",
    ]);
    expect(messages(text)).toEqual([
      [
        5,
        'subject "leads.lead.removed.v1" is not in the code: fix the diagram, or add it to a `%% planned:` line in this block',
      ],
      [
        6,
        'route "/api/v1/staff/tasks" is not in the code: fix the diagram, or add it to a `%% planned:` line in this block',
      ],
      [
        7,
        'path "packages/contracts" is not in the code: fix the diagram, or add it to a `%% planned:` line in this block',
      ],
      [
        7,
        'host "host: billing" is not in the code: fix the diagram, or add it to a `%% planned:` line in this block',
      ],
    ]);
  });

  test("a planned name passes until it exists; then the planned line must lose it", () => {
    const planned = doc([
      "sequenceDiagram",
      "  %% planned: leads.lead.removed.v1, packages/contracts",
      "  L-)N: leads.lead.removed.v1",
      "  Note over L: packages/contracts",
    ]);
    expect(messages(planned)).toEqual([]);
    const built = { ...sources, subject: new Set(["leads.lead.removed.v1"]) };
    // The subject exists now; the path is still planned and not built, so it still passes.
    expect(messages(planned, built)).toEqual([
      [
        6,
        'subject "leads.lead.removed.v1" exists now: remove it from the block\'s `%% planned:` line',
      ],
    ]);
  });

  test("a kind whose source doesn't exist yet is not checked", () => {
    const text = doc([
      "sequenceDiagram",
      "  L-)N: anything.at.all.v9",
      "  W->>G: GET /api/v1/whatever",
    ]);
    expect(messages(text, { ...sources, subject: null, route: null })).toEqual(
      [],
    );
  });

  test("routes compare with their parameters normalized", () => {
    expect(normalizeRoute("/api/v1/staff/leads/{id}/")).toBe(
      "/api/v1/staff/leads/{}",
    );
    expect(normalizeRoute("/api/v1/staff/leads/:leadId")).toBe(
      "/api/v1/staff/leads/{}",
    );
  });
});

describe("the index", () => {
  test("every file with a diagram is linked from the index, the index itself excepted", () => {
    const files = [
      "docs/architecture/README.md",
      "docs/architecture/overview.md",
      "docs/architecture/flows/login.md",
      "docs/architecture/domains/web.md",
    ];
    const index =
      "| [overview.md](overview.md) | ... |\n| [flows/login.md](flows/login.md) | ... |";
    expect(unindexed(files, CONFIG.index, index)).toEqual([
      "docs/architecture/domains/web.md",
    ]);
  });
});

describe("review cases", () => {
  test("a route before a colon or at the end of a sentence is still the route", () => {
    const text = doc([
      "sequenceDiagram",
      "  A->>B: PATCH /api/v1/staff/leads/{id}: done",
      "  Note over A: calls /api/v1/staff/leads/{id}.",
    ]);
    expect(messages(text)).toEqual([]);
  });

  test("a route segment named apps or packages is not a workspace path", () => {
    expect(
      messages(
        doc(["sequenceDiagram", "  A->>B: GET /api/v1/staff/leads/{id}/apps"]),
        { ...sources, route: new Set(["/api/v1/staff/leads/{}/apps"]) },
      ),
    ).toEqual([]);
  });

  test("a planned host matches whatever its spacing", () => {
    expect(
      messages(
        doc([
          "flowchart LR",
          "  %% planned: host:billing",
          "  subgraph c[host:billing]",
          "  end",
        ]),
      ),
    ).toEqual([]);
  });

  test("a fence inside a longer fence is an example, not a diagram; an unclosed block is an error", () => {
    const example = [
      "````markdown",
      "```mermaid",
      "flowchart LR",
      "  a[packages/gone]",
      "```",
      "````",
    ].join("\n");
    expect(mermaidBlocks(example)).toEqual([]);
    const open = "```mermaid\nflowchart LR\n  a --> b";
    expect(messages(open)).toEqual([
      [1, "the ```mermaid block is never closed"],
    ]);
  });

  test("index links count as whole paths, with ./ or not", () => {
    const files = [
      "docs/architecture/flows/a.md",
      "docs/architecture/flows/b.md",
    ];
    expect(
      unindexed(files, CONFIG.index, "[a](./flows/a.md) [b](flows/b.md.old)"),
    ).toEqual(["docs/architecture/flows/b.md"]);
  });
});
