# TYPESCRIPT.md

This project follows established public TypeScript and JavaScript style guides.

## Applicability

Read this guide only when the task involves TypeScript, Discord adapter code,
Bun runtime code, or TypeScript-related checks.

Do not read or apply this guide for unrelated work.

Authoritative references:

- Google TypeScript Style Guide: https://google.github.io/styleguide/tsguide.html
- Google TypeScript Style Guide source: https://github.com/google/styleguide
- Google TypeScript Style tooling: https://github.com/google/gts
- TypeScript project coding guidelines: https://github.com/microsoft/TypeScript-wiki/blob/main/Coding-guidelines.md
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html

For general TypeScript application code, this project primarily follows the
Google TypeScript Style Guide.

The TypeScript project's own coding guidelines are useful as a reference, but
they are written for contributors to the TypeScript compiler/codebase itself and
are not a general community style guide. Use them only when they clarify
TypeScript-specific conventions.

## Rule of Precedence

When formatting or reviewing TypeScript code:

1. Run the configured formatter and linter.
2. Follow the Google TypeScript Style Guide.
3. Follow project ESLint and TypeScript compiler settings.
4. Use the TypeScript Handbook for language semantics.
5. Do not invent local style rules unless they are documented in this file.

Formatting and linting should be mostly mechanical. Humans should not spend PR
review time debating formatting that tools can enforce.

## Required Commands

Before opening a PR, run:

```bash
bun run lint
bun run typecheck
bun run test
```

## Formatter and Linter

This project should use automated formatting and linting.

Recommended tools:

- Prettier for formatting
- ESLint for linting
- TypeScript compiler for type checking

Do not manually reformat code against the formatter output.

If formatter output looks bad, prefer changing the expression structure rather
than hand-formatting around the tool.

Good:

```ts
const result = await createTicket({
  title,
  requesterId,
});
```

Avoid fighting the formatter:

```ts
const result = await createTicket({ title, requesterId });
```

## TypeScript Strictness

TypeScript code should be written assuming strict type checking.

Recommended `tsconfig.json` baseline:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": true
  }
}
```

Do not bypass type checking unless there is a documented reason.

Avoid:

```ts
const value: any = response;
```

Prefer:

```ts
const value: unknown = response;
```

Then narrow it:

```ts
if (typeof value === "object" && value !== null) {
  // ...
}
```

## Naming

Follow TypeScript and JavaScript naming conventions.

### Variables and Functions

Use `camelCase`.

Good:

```ts
const userName = "Ada";

function loadUserSettings() {
  // ...
}
```

Avoid:

```ts
const user_name = "Ada";

function LoadUserSettings() {
  // ...
}
```

### Types, Interfaces, Classes, and Enums

Use `PascalCase`.

Good:

```ts
type UserSettings = {
  theme: Theme;
};

interface TicketRepository {
  findById(ticketId: string): Promise<Ticket | null>;
}

class FileStore {}

enum Theme {
  Light = "light",
  Dark = "dark",
}
```

Avoid:

```ts
type userSettings = {};
interface ticketRepository {}
class fileStore {}
```

### Constants

Use `camelCase` for local constants.

```ts
const retryCount = 3;
```

Use `SCREAMING_SNAKE_CASE` only for true constants that are static,
global, and configuration-like.

```ts
const MAX_RETRY_COUNT = 3;
const DEFAULT_TIMEOUT_MS = 5_000;
```

### Acronyms

Treat acronyms as words.

Good:

```ts
const httpClient = createHttpClient();
type ApiResponse = {};
class UrlParser {}
```

Avoid:

```ts
const HTTPClient = createHTTPClient();
type APIResponse = {};
class URLParser {}
```

## File Naming

This project prefers `kebab-case` for TypeScript files:

```txt
apps/
  xquare-supporter/
    modules/
      ticket/
        usecases/
          create-ticket.ts
        ports/
          input/
            discord/
              ticket-command.ts
libs/
  discord/
    register-discord-events.ts
  utils/
    parse-config.ts
```

Entrypoint and barrel files may keep conventional names such as `index.ts`.

Do not mix multiple file naming styles in the same area unless there is a
documented reason.

## Imports

Use ES module imports.

Good:

```ts
import type { CommandContract } from "@contracts/command-contract";
import { createDiscordClient } from "@discord/index";
import { parseConfig } from "@utils/parse-config";
```

Avoid CommonJS in TypeScript:

```ts
const fs = require("fs");
```

Prefer named imports when they improve clarity.

```ts
import { Client, Events } from "discord.js";
```

Avoid namespace imports unless the library convention calls for it.

```ts
import * as discord from "discord.js";
```

Do not leave unused imports.

## Exports

Prefer named exports for shared utilities, API functions, and types.

Good:

```ts
export function createTicket(input: CreateTicketInput): Promise<CreateTicketOutput> {
  // ...
}

export type CreateTicketInput = {
  title: string;
  requesterId: string;
};
```

Default exports are allowed for framework-required or convention-heavy files,
but avoid using them as the default project-wide pattern.

Good:

```ts
export default ticketCommands;
```

Avoid excessive default exports in shared modules:

```ts
export default createTicket;
```

## Types

### Prefer Precise Types

Avoid `any`.

Avoid:

```ts
function handleMessage(message: any) {
  return message.value;
}
```

Good:

```ts
function handleMessage(message: unknown) {
  if (!isMessage(message)) {
    throw new Error("Invalid message");
  }

  return message.value;
}
```

### Use `type` or `interface` Consistently

Either `type` or `interface` may be used. This project prefers:

- `type` for DTOs, unions, mapped types, and function shapes
- `interface` for object contracts intended to be implemented by classes

Good:

```ts
export type CreateTicketInput = {
  title: string;
  requesterId: string;
};

export type UsecaseResult<T> = { ok: true; value: T } | { ok: false; error: AppError };

export interface TicketRepository {
  findById(ticketId: string): Promise<Ticket | null>;
}
```

### Avoid Unnecessary Type Annotations

Let TypeScript infer obvious local types.

Good:

```ts
const count = 0;
const title = "Untitled";
```

Avoid:

```ts
const count: number = 0;
const title: string = "Untitled";
```

Add annotations at boundaries.

Good:

```ts
export async function createTicket(input: CreateTicketInput): Promise<CreateTicketOutput> {
  return ticketRepository.create(input);
}
```

## Null and Undefined

Prefer `undefined` for absent optional values in TypeScript APIs.

Good:

```ts
type User = {
  displayName?: string;
};
```

Use `null` only when it is semantically meaningful or required by an external
API.

Good:

```ts
type FindTicketResult = Ticket | null;
```

Avoid mixing both for the same concept:

```ts
type BadResult = Ticket | null | undefined;
```

## Equality

Use strict equality.

Good:

```ts
if (status === "ready") {
  // ...
}
```

Avoid:

```ts
if (status == "ready") {
  // ...
}
```

## Arrays and Objects

Prefer immutable operations unless mutation is intentional.

Good:

```ts
const nextItems = items.map((item) => (item.id === updated.id ? updated : item));
```

Avoid unexpected mutation:

```ts
items.push(updated);
```

Mutation is allowed for local temporary values where it improves clarity and does
not leak outside the function.

```ts
const result: string[] = [];

for (const item of items) {
  if (item.visible) {
    result.push(item.name);
  }
}
```

## Functions

Prefer small functions with explicit boundaries.

Good:

```ts
function isValidTitle(title: string): boolean {
  return title.trim().length > 0 && title.length <= 120;
}
```

Avoid functions that mix validation, API calls, UI updates, and logging.

Use early returns to reduce nesting.

Good:

```ts
function formatTitle(title: string | undefined): string {
  if (!title) {
    return "Untitled";
  }

  return title.trim();
}
```

Avoid:

```ts
function formatTitle(title: string | undefined): string {
  if (title) {
    return title.trim();
  } else {
    return "Untitled";
  }
}
```

## Async Code

Use `async`/`await` for asynchronous control flow.

Good:

```ts
export async function loadSupporterConfig(): Promise<SupporterConfig> {
  return readSupporterConfig();
}
```

Avoid mixing `.then()` chains unless it improves composition.

```ts
loadSupporterConfig().then((config) => {
  applySupporterConfig(config);
});
```

Always handle errors at the appropriate boundary.

Good:

```ts
try {
  await createTicket(input);
} catch (error) {
  logger.error(getErrorMessage(error));
}
```

## Discord Boundary Rules

Do not put business decisions directly inside Discord command or event handlers.

Discord input adapters should translate Discord.js input into usecase input,
call the usecase, and translate the result back to a Discord response.

Avoid:

```ts
export const ticketCommand = {
  async execute(interaction: ChatInputCommandInteraction) {
    const title = interaction.options.getString("title", true);

    if (title.length > 120) {
      await interaction.reply("Title is too long.");
      return;
    }

    const ticketId = crypto.randomUUID();
    await interaction.reply(`Created ticket ${ticketId}.`);
  },
};
```

Good:

```ts
export const ticketCommand = {
  async execute(interaction: ChatInputCommandInteraction) {
    const result = await createTicket({
      title: interaction.options.getString("title", true),
      requesterId: interaction.user.id,
    });

    await interaction.reply(formatCreateTicketResult(result));
  },
};
```

Keep reusable Discord.js integration code in `libs/discord`. Keep
service-specific ticket policy and workflows in `apps/xquare-supporter`.

## Error Handling

Do not assume caught errors are `Error`.

Good:

```ts
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "Unknown error";
}
```

For adapter and usecase boundary errors, define a shared error shape.

```ts
export type AppError = {
  code: string;
  message: string;
};

export function isAppError(error: unknown): error is AppError {
  return typeof error === "object" && error !== null && "code" in error && "message" in error;
}
```

## Agent Instructions

Coding agents must follow these rules:

1. Do not invent local TypeScript formatting rules.
2. Run the configured formatter and linter.
3. Prefer strict TypeScript types.
4. Do not use `any` unless explicitly justified.
5. Use `unknown` for untrusted values and narrow before use.
6. Use `camelCase` for variables and functions.
7. Use `PascalCase` for types, interfaces, classes, and enums.
8. Keep Discord input adapters separate from domain and usecase logic.
9. Do not put service-specific business policy in `libs/discord`.
10. Prefer named exports for shared modules.
11. When unsure, check the Google TypeScript Style Guide:
    [https://google.github.io/styleguide/tsguide.html](https://google.github.io/styleguide/tsguide.html)
