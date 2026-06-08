# COMMON.md

This document defines common coding-agent workflow and maintenance rules.

## Applicability

Read this guide for every file-changing coding-agent task.

## Workflow

Inspect the smallest useful local context before changing files.

For substantial changes, keep a short working plan and update it as the work
progresses.

Keep changes scoped to the user's request and to the ownership boundaries
documented in the relevant guides.

Do not revert or overwrite unrelated user changes.

After making changes, run the most relevant verification command available for
the touched files. For TypeScript changes, prefer `bun run typecheck` unless a
more specific command exists.

Report what changed and which verification commands ran.

## File Responsibility

When writing code, keep each file focused on the smallest practical
responsibility.

A file should usually have one clear reason to change. Avoid mixing unrelated
concerns such as config loading, domain policy, adapter conversion, command
registration, and business workflow in the same file.

Prefer extracting a new file when a block of code has a distinct owner,
lifecycle, dependency boundary, or test surface.

Do not split code only to make files artificially tiny. A small local helper may
stay with its only caller when extracting it would make the code harder to read.

## Library Preference

Prefer a well-maintained library over hand-rolled logic when the task involves a
standard, established, or failure-prone concern.

Examples:

```txt
parsing or serializing data formats
protocol clients
cryptography
date and time handling
schema validation
routing
database access
platform SDK integration
```

Before adding a library, check that it is actively maintained, fits the runtime,
and has a focused API for the task.

Do not add a library for tiny project-specific logic when a local function is
clearer and safer.

## Configuration

Use maintained parsers for structured config formats such as TOML or YAML.

Do not parse structured config files with ad hoc string manipulation.
