# DIRECTORY.md

This document defines the directory ownership and dependency rules for the
workspace.

## Applicability

Read this guide when creating, moving, or naming directories and when deciding
where application, module, adapter, contract, script, or configuration files
should live.

## Top-Level Layout

```txt
apps/
  <service-name>/
    modules/
      <module-name>/
        domain/
        usecases/
        services/
        ports/
          input/
            <platform>/
          output/

libs/
  contracts/
  discord/
  utils/
```

## Ownership Rules

`apps/<service-name>` owns service-specific behavior.

Business logic belongs to the app that owns the service. For example,
`apps/xquare-supporter` owns supporter ticket workflows, policies, and module
composition.

`libs` owns reusable boundaries and adapters, not application policy.

Do not move code to `libs` only because it is duplicated. Move code to `libs`
only when the code is stable, application-neutral, and useful to more than one
app without knowing any app-specific business rule.

## Dependency Direction

Dependencies must stay one-way.

```txt
apps/<service-name> -> libs/contracts
apps/<service-name> -> libs/discord
libs/discord       -> libs/contracts
libs/discord       -> discord.js
libs/contracts     -> no app code
libs/*             -> no apps/* imports
```

`libs` must never import from `apps`.

Apps pass contract-shaped objects into library functions. Libraries must not
discover, import, or know about app modules.

## App Modules

Use module-oriented layout inside each service app.

```txt
apps/<service-name>/modules/<module-name>/
  domain/
  usecases/
  services/
  ports/
    input/
      <platform>/
    output/
```

`domain` contains business concepts, entities, value objects, and domain rules.
It must not depend on Discord, config files, environment variables, database
clients, HTTP clients, or app bootstrapping code.

`usecases` contains application workflows such as creating, closing, assigning,
or listing tickets. Use cases may depend on `domain` and `ports/output`.

`services` contains shared domain or application services used by multiple
usecases in the same module. Do not use it as a miscellaneous folder.

`ports/input/<platform>` contains inbound entry code for a specific platform.
For Discord, this includes command and event definitions that translate platform
input into usecase input.

By project convention, `ports/input/<platform>` may contain the concrete inbound
adapter code. Keep business decisions out of this directory.

`ports/output` contains outbound contracts required by usecases, such as
repository, notifier, user lookup, or external service interfaces.

## Contracts

`libs/contracts` defines the shared contract language between apps and
adapters.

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

## Discord Adapter

`libs/discord` contains Discord.js integration code.

Examples:

```txt
contract command -> Discord slash command conversion
Discord interaction -> contract context conversion
Discord client setup helpers
Discord command deployment helpers
```

`libs/discord` may depend on `discord.js` and `libs/contracts`. It must not
depend on `apps`.

## Utilities

`libs/utils` is only for small, application-neutral utilities.

Do not put Discord-specific helpers, ticket policy, app config, domain logic, or
workflow logic in `libs/utils`.

## Scripts

Operational or one-off commands belong in the owning app's `scripts` directory.

Examples:

```txt
apps/xquare-supporter/scripts/deploy-commands.ts
```

Scripts may compose app modules and libraries because they are entrypoints.

## Configuration

Service-specific config belongs inside the owning app.

```txt
apps/<service-name>/config/
  default.toml
  development.toml
  production.toml
```

Use config files for commit-safe settings such as channel IDs, role IDs, feature
flags, and log levels.

Use environment files for secrets.

```txt
apps/<service-name>/.env.example
```

Examples of secrets:

```txt
DISCORD_TOKEN
API_KEYS
DATABASE_PASSWORD
```

Do not recreate broad `global` directories for configuration. Prefer explicit
directories such as `config`, module-local files, or app entrypoint composition.
