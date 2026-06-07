# GIT.md

This document defines project-wide Git conventions for branches, commits, pull
requests, and history management.

## Applicability

Read this guide for every file-changing coding-agent task.

Also read this guide when the task involves GitHub issues, worktrees, branches,
commits, pull requests, merge/rebase, tags, releases, lockfiles, generated
files, secrets, or history management.

Do not read or apply this guide for unrelated work.

## General Principles

Git history should be readable, searchable, and useful for future debugging.

Commits and pull requests should explain intent, not only implementation.

Prefer small, focused changes over large mixed changes.

A good Git history should make it easy to answer:

- what changed
- why it changed
- when it changed
- which issue or decision caused it
- how to revert or investigate it later

## Agent Workflow

When a coding agent is asked to do file-changing work, always follow this flow:

1. Follow `AGENTS.md` guide routing and read only the relevant guide files.
2. Inspect the smallest amount of local context needed to understand the task.
3. Write a concise plan for the requested work.
4. Ask the user to approve the plan before making changes or running task
   commands.
5. Do not execute the plan until the user approves it.
6. If the user changes the request or rejects the plan, update the plan and ask
   for approval again.
7. After approval, create or identify the related GitHub issue through the
   user's shell environment, using `gh issue create` when creating a new issue.
8. Create a dedicated Git worktree for the session using a branch name that
   includes the issue number, then perform all file-changing work inside that
   worktree.
9. Include the issue number in branch names, commit context, and pull request
   context whenever applicable.
10. Execute the approved plan.
11. Review your own work before reporting back.

All implementation work must follow this GitHub flow:

1. Create or identify the related GitHub issue using `gh issue create` when a
   new issue is needed.
2. Create a working branch and dedicated Git worktree for that issue.
3. Make and self-review changes inside the dedicated worktree.
4. Commit incrementally by coherent work unit.
5. Push the branch to the configured upstream.
6. Open a pull request using `gh pr create`.
7. Reference the GitHub issue in the pull request body and commits when
   appropriate.

When executing approved work that changes files, commit incrementally by
coherent work unit as soon as each unit is complete and self-reviewed.

Do not wait until the entire request is finished if the work naturally separates
into independent reviewable commits.

Do not directly push implementation changes to the main branch without first
creating both a GitHub issue and a pull request unless the user explicitly
instructs otherwise.

After completing any remaining file-changing work, always create a Git commit.
After committing file-changing work, push the resulting commits to the working
branch and create a pull request through `gh pr create` unless the user
explicitly asks not to.

## Branch Naming

Branch names should be lowercase and descriptive.

Use short words separated by hyphens.

Recommended format:

```txt
<type>/<issue-number>-<short-description>
```

Common branch types:

```txt
feature
fix
refactor
docs
test
chore
release
hotfix
experiment
```

Examples:

```txt
feature/142-add-ticket-search
fix/218-window-resize-state
refactor/301-discord-interaction-errors
docs/52-agent-guide-routing
test/411-add-path-validation-cases
chore/509-update-dependencies
```

Avoid:

```txt
my-branch
work
temp
fix
new
asdf
john-test
final-final
codex/docs/52-agent-guide-routing
agent/fix-window-resize-state
```

Branch names should describe the change, not the person making the change.

Agent-created branch names must use the recommended format:

```txt
<type>/<issue-number>-<short-description>
```

Agent-created branch names must include the related issue number.

Do not add agent-specific prefixes such as `codex/`, `agent/`, assistant names,
or person names.

## Worktrees

Each coding agent session must use its own Git worktree before making file
changes.

Do not make implementation changes in the primary checkout when multiple coding
agent sessions may run in parallel.

## Commit Scope

Each commit should represent one logical change.

Good commits usually do one of these:

- add a feature
- fix a bug
- refactor existing code
- update documentation
- add or update tests
- change configuration
- update dependencies

Avoid mixing unrelated changes in one commit.

For example, do not combine:

- formatting changes
- feature work
- dependency updates
- unrelated bug fixes

unless they are required for the same logical change.

## Commit Message Format

Use clear, imperative commit messages.

Commit messages must be written in English.

Recommended format:

```txt
<type>: <summary>
```

Examples:

```txt
feat: add ticket search command
fix: prevent path traversal in file open command
refactor: normalize Discord interaction errors
docs: add common naming guidelines
test: add workspace validation cases
chore: update Bun lockfile
```

The summary should:

- be written in English
- use the imperative mood
- be concise
- describe the change
- name the concrete file, module, behavior, or configuration area when that
  makes the change easier to understand
- avoid trailing punctuation

Good:

```txt
fix: reject absolute paths
docs: update AGENTS.md commit message rules
build: add Discord command deployment script
```

Avoid:

```txt
fixed path bug.
docs: clarify commit message content
docs: address user feedback
```

Commit messages must describe the actual code, documentation, configuration, or
behavior change.

Do not describe how the user requested the work, quote the user's phrasing, or
frame the commit around the conversation.

Commit summaries must be concrete enough to identify what changed. Prefer naming
the affected file, module, behavior, or configuration area when helpful.

## Agent Commit Execution

Commits must be made through the user's shell environment.

Do not use the assistant's own Git identity, signing configuration, or external
commit mechanism.

When committing through the user's account, keep the user's configured commit
signing enabled. Do not disable the user's signing configuration.

Only disable or avoid the assistant's own signing option or identity. The commit
must reflect the user's repository configuration and account settings.

Before committing, inspect the working tree and staged changes. If multiple
unrelated changes are present, split them into small, coherent commits by topic
or intent instead of creating one large mixed commit.

## Commit Types

Use commit types consistently.

Common types:

| Type       | Use                                    |
| ---------- | -------------------------------------- |
| `feat`     | user-visible feature                   |
| `fix`      | bug fix                                |
| `refactor` | behavior-preserving code restructuring |
| `docs`     | documentation-only change              |
| `test`     | test-only change                       |
| `chore`    | maintenance task                       |
| `style`    | formatting-only change                 |
| `perf`     | performance improvement                |
| `build`    | build system or dependency change      |
| `ci`       | CI configuration change                |
| `revert`   | revert a previous change               |

Do not use multiple types for one commit.

If a commit needs multiple types, it probably contains multiple logical changes.

## Commit Body

Use a commit body when the summary alone does not explain the reason.

The body should explain:

- why the change was needed
- what tradeoff was made
- what behavior changed
- what follow-up is needed
- whether there are migration or compatibility concerns

Example:

```txt
fix: reject paths outside workspace

Canonicalizing paths before validation prevents symlink escapes from reaching
files outside the selected workspace directory.

This also normalizes behavior across direct file opens and drag-and-drop imports.
```

Avoid bodies that only repeat the diff.

## Breaking Changes

If a change breaks existing behavior, mark it clearly.

Recommended format:

```txt
feat: change ticket export format

BREAKING CHANGE: ticket export now writes metadata as frontmatter instead of a
separate JSON sidecar file.
```

Breaking changes should explain:

- what changed
- who is affected
- how to migrate
- whether old data or behavior is still supported

## Issue References

Reference related issues when applicable.

Examples:

```txt
fix: prevent duplicate workspace windows

Closes #142.
```

```txt
docs: clarify naming rules

Refs #188.
```

Use:

- `Closes` when the change completes the issue
- `Refs` when the change is related but does not complete it

## Pull Request Size

Pull requests should be small enough to review carefully.

Prefer one pull request per logical change.

Avoid combining unrelated work such as:

- feature implementation
- large refactor
- formatting changes
- dependency updates
- documentation rewrite

If a large change is necessary, split it into reviewable steps when practical.

## Pull Request Description

A pull request description should explain the change clearly.

Recommended sections:

```md
## Summary

Describe what changed.

## Why

Explain why the change is needed.

## Testing

List the checks that were run.

## Notes

Mention risks, follow-ups, migrations, or reviewer context.
```

Example:

```md
## Summary

Adds validation for Discord command input before creating supporter tickets.

## Why

Discord interaction input is not trusted at the adapter boundary. Validation
prevents malformed command values from reaching ticket usecases.

## Testing

- `bun run lint`
- `bun run typecheck`
- `bun run test`

## Notes

This does not yet persist ticket audit history.
```

## Pull Request Review

Review should focus on correctness, maintainability, security, and clarity.

Reviewers should check:

- whether the change solves the intended problem
- whether the code is understandable
- whether tests cover meaningful behavior
- whether adapter boundaries validate untrusted platform input
- whether security-sensitive changes are reviewed carefully

Avoid spending review time on formatting that automated tools should handle.

## Merge Policy

Do not use squash merges for agent-created pull requests.

When merging an agent-created pull request, preserve the PR commit history with
a regular merge commit unless the user explicitly instructs a different merge
strategy in the same request.

If the user asks to merge a pull request without naming a merge strategy, do not
infer squash merge. Use a regular merge commit.

Do not merge temporary, noisy, or misleading commit messages into the main branch
when they reduce history quality.

Examples of messages that should not appear in main history:

```txt
wip
fix typo
more changes
try again
final
final final
debug
```

## Rebase and Merge Updates

Keep branches up to date with the main branch before merging when practical.

Use rebase for local cleanup only when it is safe.

Do not rewrite shared branch history unless the team has agreed to it.

Safe:

```bash
git fetch origin
git rebase origin/main
```

Use with care on branches shared with others.

If a branch is already used by multiple people, prefer merging `main` into the
branch or coordinate before rebasing.

## Force Push

Avoid force pushing shared branches.

If force push is necessary, use:

```bash
git push --force-with-lease
```

Do not use plain force push.

Avoid:

```bash
git push --force
```

`--force-with-lease` is safer because it refuses to overwrite remote changes that
were not present locally.

## Generated Files

Do not commit generated files unless the project explicitly expects them to be
versioned.

Common generated files include:

- build outputs
- temporary files
- local caches
- coverage output
- logs
- editor metadata
- OS metadata files

If generated files must be committed, document why.

## Lockfiles

Commit lockfiles when they define reproducible installs for the project.

For Bun projects, commit:

```txt
bun.lock
```

Do not manually edit lockfiles.

Update lockfiles through the package manager.

```bash
bun install
```

## Dependency Updates

Dependency updates should usually be separate from feature changes.

A dependency update PR should explain:

- which dependencies changed
- why the update is needed
- whether the update includes breaking changes
- what checks were run

Avoid hiding dependency updates inside unrelated feature PRs.

## Formatting-Only Changes

Formatting-only changes should be separate from behavior changes.

If formatting is required before a code change, prefer one formatting commit or
PR before the behavior change.

This keeps review diffs easier to understand.

## Secrets

Never commit secrets.

Do not commit:

- API keys
- access tokens
- refresh tokens
- private keys
- passwords
- certificates with private material
- production environment files
- user data
- local database files

If a secret is committed, notify the team immediately and rotate it. Removing the
secret from a later commit is not enough.

## Large Files

Avoid committing large binary files unless they are required source assets.

Large files should have a clear reason to live in Git.

If large binary assets are required, consider whether Git LFS or another artifact
storage mechanism is more appropriate.

## Conflict Resolution

When resolving merge conflicts:

1. Understand both sides of the conflict.
2. Keep the intended behavior from both changes when possible.
3. Re-run relevant tests after resolving.
4. Do not accept one side blindly unless the other side is truly obsolete.

Conflict resolution should not introduce unrelated cleanup.

## Reverts

Prefer reverting over manually undoing changes when rolling back a merged change.

```bash
git revert <commit>
```

A revert commit should explain why the original change is being reverted.

Example:

```txt
revert: revert ticket import streaming

The streaming implementation causes progress events to be emitted after the
window is closed. Revert while the lifecycle bug is investigated.

Refs #219.
```

## Tags and Releases

Release tags should be stable and consistent.

Recommended format:

```txt
v<major>.<minor>.<patch>
```

Example:

```txt
v1.4.2
```

Do not move release tags after publishing unless the team explicitly agrees.

## Agent Instructions

Coding agents must follow these Git rules:

1. Keep commits focused on one logical change.
2. Create and use a dedicated Git worktree for each coding agent session before
   making file changes.
3. Use clear imperative commit messages.
4. Use consistent commit types.
5. Do not mix unrelated formatting, dependency, and behavior changes.
6. Do not commit generated files, local caches, or secrets.
7. Use Bun to update Bun lockfiles.
8. Do not manually edit lockfiles.
9. Prefer small pull requests.
10. Include testing information in pull request descriptions.
11. Use `--force-with-lease` instead of `--force` when force push is necessary.
12. Do not rewrite shared branch history without coordination.
13. Keep dependency updates separate when practical.
