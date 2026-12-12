# Third-party licenses

This blueprint vendors skills, agents and docs from the projects below. They live in `.claude/library/<source>/`, and the ones promoted to `.claude/skills/` are listed per source.

**Changes made here:** skills renamed on collisions, Cursor or plugin paths rewritten for this layout, `disable-model-invocation` removed, `paths:` frontmatter added to the stack skills, some descriptions shortened, `evals/` and Codex `agents/openai.yaml` folders dropped, and the pstack guide images removed.

## mattpocock/skills — https://github.com/mattpocock/skills

In `.claude/skills/`: grilling, tdd, diagnosing-bugs, domain-modeling, codebase-design, prototype, two-axis-review (was `code-review`), handoff, to-spec, to-tickets. The rest are in `library/mattpocock/`, where `pr-body` was `pr`.

```
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## pstack (cursor/plugins) — https://github.com/cursor/plugins/tree/main/pstack

In `.claude/skills/`: blast-radius, typescript-best-practices. The rest are in `library/pstack/`, where `tdd-bugfix`, `teach-work` and `reflect-skills` were `tdd`, `teach` and `reflect`.

```
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## docker/skills — https://github.com/docker/skills (Apache-2.0, v0.3.1)

In `.claude/skills/` (with `paths:` added): docker-build-strategies, docker-compose-patterns, docker-project-foundations, docker-destructive-guardrails, docker-docs. The rest are in `library/docker/`. Full license text: `library/docker/LICENSE`. Copyright Docker, Inc.

## nestjs-skills — https://github.com/amirtaherkhani/nestjs-skills (Apache-2.0)

In `.claude/skills/` (with `paths:` added): all except `nestjs-git-commit-pr-message`, which is in `library/nestjs/`. Full license text: `library/nestjs/LICENSE`. NOTICE (`library/nestjs/NOTICE`): "NestJS Skills, Copyright 2026 amirtaherkhani. This product is licensed under the Apache License, Version 2.0."

## wshobson/agents, plugin backend-development — https://github.com/wshobson/agents (MIT)

In `.claude/skills/` (with `paths:` added): api-design-principles. The rest are in `library/wshobson-backend/` (skills, agents, the feature-development command). Full license text: `library/wshobson-backend/LICENSE`, Copyright (c) 2024 Seth Hobson.

## supabase/agent-skills — https://github.com/supabase/agent-skills (MIT, commit `c9be0e9`, 2026-10-02)

In `.claude/skills/` (with `paths:` added): supabase (v0.1.2), supabase-postgres-best-practices (v1.1.1). The `supabase` skill also got a short "In this repo, the project rules win" note under its title (the project's migration tool, local-only writes, no feedback issues without the owner). Full license text: `library/supabase/LICENSE`, Copyright (c) 2026 Supabase.
