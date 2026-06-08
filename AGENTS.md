# AGENTS.md

Use this file only to route coding agents to the smallest relevant guide files. Detailed project rules live in `docs/guide`.

## Reading Limits

Do not read guide files speculatively or read all of `docs/guide` by default.

Read only the guide whose scope directly matches the current request, files to be touched, or commands to be run. Do not read unrelated guides just to be thorough, reduce uncertainty, or understand the whole project.

If the relevant guide is unclear, inspect the smallest useful local context first, then choose the narrowest matching guide. Never load all guides because of uncertainty.

For project exploration or understanding tasks, inspect only the scope explicitly requested by the user. Do not broaden the scope unless the user approves it or the task cannot be completed otherwise.

For non-changing requests such as simple questions, status checks, file lookups, or command-output requests, do not read guide files unless the answer directly depends on a specific guide.

If the user asks about guide files, read only the guide files named or directly implied.

## Required Guides

For user-facing responses, apply `docs/guide/answer.md`. If already known in the current context, do not reread it for simple non-changing requests.

For any file-changing work, read:

* `docs/guide/common.md`
* `docs/guide/git.md`

Then read only additional guides that directly match the task.

For TypeScript code changes, always read `docs/guide/typescript.md` before writing or editing TypeScript.

For directory creation, movement, naming, or ownership decisions, read `docs/guide/directory.md`.

## Guide Map

* `docs/guide/answer.md`: response behavior, factual-answer grounding, concise status/progress language.
* `docs/guide/common.md`: common coding-agent workflow, library preference, verification, and maintenance rules.
* `docs/guide/directory.md`: app, module, library, contract, adapter, script, and config directory ownership rules.
* `docs/guide/typescript.md`: typescript code convention.
* `docs/guide/git.md`: GitHub issues, worktrees, branches, commits, pull requests, merge/rebase, tags, releases, lockfiles, generated files, secrets, and history management.
