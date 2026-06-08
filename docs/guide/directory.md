# DIRECTORY.md

This document defines the directory ownership and dependency rules for the
workspace.

## Applicability

Read this guide when creating, moving, or naming directories and when deciding
where application, module, adapter, contract, script, or configuration files
should live.

## Top-Level Layout

```txt
core/
  <service-name>/
    modules/
      <module-name>/
        domain/
        application/
        ports/
          input/
            commands/
            queries/
          output/

apps/
  <service-name>/
    <platform>/
      index.ts
      config/
      adapter/
        input/
        output/

libs/
  <shared-technical-library>/
```

## Ownership Rules

`core/<service-name>` owns service-specific business behavior.

Business logic belongs to the core that owns the service. For example,
`core/xquare-supporter` owns supporter ticket workflows, policies, domain
entities, command/query handlers, application services, and port contracts.

`apps/<service-name>/<platform>` owns platform runtime code. For example,
`apps/xquare-supporter/discord` owns Discord bootstrapping, Discord SDK setup,
Discord input adapters, output adapter implementations, configuration loading,
and dependency composition for the Discord runtime.

Platform runtimes should follow the official architecture and conventions of
their platform SDK when that does not conflict with the core dependency rules.
For example, Discord runtime code may be organized around Discord commands,
events, interactions, and client setup.

`libs` owns reusable technical utilities, not application policy.

Do not move code to `libs` only because it is duplicated. Move code to `libs`
only when the code is stable, application-neutral, and useful to more than one
app without knowing any app-specific business rule.

Examples that fit `libs`:

```txt
database connection factories
transaction helpers
logger setup
config file parsing helpers
http client wrappers
platform-neutral utility types
```

Examples that do not fit `libs`:

```txt
TicketCommandRepository implementations
TicketQueryRepository implementations
ticket table mapping
supporter ticket workflows
Discord ticket command handling
XQUARE issue type policy
```

## Dependency Direction

Dependencies must stay one-way.

```txt
apps/<service-name>/<platform> -> core/<service-name>
apps/<service-name>/<platform> -> libs/*
core/<service-name>            -> no apps/* imports
core/<service-name>            -> no platform SDKs
libs/*                         -> no apps/* imports
libs/*                         -> no core/* imports
```

`core` must not depend on Discord, Slack, database clients, environment
variables, config files, HTTP clients, or app bootstrapping code.

`libs` must never import from `apps` or `core`.

Database SDK access must go through `libs/database`. Runtime apps and adapters
must not import `mongodb` or another database SDK directly. `libs/database`
owns client construction, connection lifecycle, and low-level database access.
It receives connection settings from the runtime instead of reading environment
variables itself.

Platform runtimes compose `core` and `libs`. For example, a Discord runtime may
import `TicketCommandRepository` and `TicketQueryRepository` from core plus a
database client from `libs/database`, then implement repository adapters inside
the Discord runtime.

## Database Library

Use `libs/database` as the only workspace boundary that imports a database SDK.

```txt
apps/<service-name>/<platform>/adapter/output
  -> @xquare/database
  -> core repository ports

core/<service-name>
  -> repository port contracts only
```

Repository adapters remain in the owning runtime app because entity mapping and
repository behavior are service-specific. They receive a database connection
from `@xquare/database` and implement the core command/query repository ports.

Do not put ticket document schemas, ticket repository implementations, domain
mapping, or application policy in `libs/database`.

## Core Modules

Use module-oriented CQRS layout inside each service core.

```txt
core/<service-name>/modules/<module-name>/
  domain/
  application/
  ports/
    input/
      commands/
      queries/
    output/
```

`domain` contains business concepts, entities, value objects, and domain rules.
It must not depend on Discord, config files, environment variables, database
clients, HTTP clients, or app bootstrapping code.

`application` contains command handler and query handler implementations plus
shared application logic used by the module. Application services may depend on
`domain` and `ports/output`. Do not use it as a miscellaneous folder.

`ports/input/commands` contains inbound write contracts. Command files must name
one state-changing operation and export a command payload plus a command handler
interface. For example, `open.ticket.command.ts` exports `OpenTicketCommand` and
`OpenTicketCommandHandler`.

`ports/input/queries` contains inbound read contracts. Query files must name one
read operation and export a query payload plus a query handler interface. For
example, `get.ticket.query.ts` exports `GetTicketQuery` and
`GetTicketQueryHandler`.

`ports/output` contains outbound contracts required by application services,
such as command repositories, query repositories, notifier, user lookup, or
external service interfaces.

Core ports are contracts, not adapters. Do not place Discord command handlers,
Slack handlers, database implementations, or SDK-specific code in `core`.

## CQRS Rules

This workspace uses CQRS in service cores.

Commands change state. Command handlers should live behind
`ports/input/commands` contracts and should depend on command-side output ports
such as `TicketCommandRepository`. Command contracts should not expose read
filters or list/search behavior.

Queries read state. Query handlers should live behind `ports/input/queries`
contracts and should depend on query-side output ports such as
`TicketQueryRepository`. Query contracts must not mutate domain state.

Command and query repositories are separate contracts even when one database
adapter implements both. Keep the separation in `core`; adapter composition can
wire one concrete class to both ports when that is practical.

Use `execute(...)` as the handler method name for both commands and queries.
The contract type name carries the operation name, such as
`AssignTicketCommandHandler` or `ListTicketsQueryHandler`.

## Platform Runtimes

Use platform-oriented layout inside each runtime app.

```txt
apps/<service-name>/<platform>/
  index.ts
  config/
  adapter/
    input/
    output/
```

`index.ts` is the composition root for that platform runtime. It may load
configuration, create SDK clients, create output adapter implementations,
instantiate application services, and register platform handlers.

`adapter/input` contains inbound adapter code for the platform. For Discord,
this includes command, event, modal, button, and interaction handlers that
translate Discord input into core command or query handler calls.

`adapter/output` contains outbound adapter implementations for the platform
runtime. For example, database-backed `TicketCommandRepository` and
`TicketQueryRepository` implementations may live here if they map core tickets
to database documents or rows.

Platform adapter code may depend on `core`, `libs`, and platform SDKs. Keep
business decisions in core; adapters should translate, call, and persist.

## Contracts

Use a `libs/contracts` package only for platform-neutral shared contract
language that is useful across multiple runtimes or libraries.

Examples:

```txt
CommandContract
CommandContext
EventContract
EventContext
ButtonContract
ModalContract
```

Contracts should describe adapter-facing input and output shapes. They should
not contain service-specific domain entities, usecases, repositories, or policy.

## Platform Libraries

Use platform-specific libraries such as `libs/discord` only when the code is
stable, reusable, and application-neutral.

Examples that fit `libs/discord`:

```txt
Discord client setup helpers
Discord command registration helpers
Discord interaction conversion helpers
```

Examples that do not fit `libs/discord`:

```txt
ticket open command handling
OpenTicketCommandHandler calls
supporter-specific Discord channel policy
```

`libs/discord` may depend on `discord.js` and other application-neutral libs. It
must not depend on `apps` or `core`.

## Utilities

`libs/utils` is only for small, application-neutral utilities.

Do not put Discord-specific helpers, ticket policy, app config, domain logic, or
workflow logic in `libs/utils`.

## Scripts

Operational or one-off commands belong in the owning runtime app's `scripts`
directory.

Examples:

```txt
apps/xquare-supporter/discord/scripts/deploy-commands.ts
```

Scripts may compose core modules and libraries because they are entrypoints.

## Configuration

Runtime-specific config belongs inside the owning runtime app.

```txt
apps/<service-name>/<platform>/config/
  default.toml
  development.toml
  production.toml
```

Use config files for commit-safe settings such as channel IDs, role IDs, feature
flags, and log levels.

Use environment files for secrets.

```txt
apps/<service-name>/<platform>/.env.example
```

Examples of secrets:

```txt
DISCORD_TOKEN
API_KEYS
DATABASE_PASSWORD
```

Do not put `.env` files, runtime config, or generated runtime artifacts in
`core`. Do not recreate broad `global` directories for configuration. Prefer
explicit runtime `config` directories or platform entrypoint composition.
