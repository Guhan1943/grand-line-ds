# Impeccable design skill

This repository is a static HTML/CSS/JavaScript application. Impeccable is a development-time agent skill; it is not a browser dependency and should not be loaded by the production website.

## Install for a local coding agent

From the repository root, run:

```bash
npx impeccable install --providers=codex --scope=project
```

After installing, reload Codex and approve the project hook from `/hooks`. The hook checks UI edits with Impeccable's detector.

Initialize project context:

```text
/impeccable init
/impeccable document
```

On Codex, use `$impeccable init` and `$impeccable document`.

## Useful commands

```text
/impeccable critique the curriculum page
/impeccable audit the learning workspace
/impeccable polish the lesson workspace
/impeccable adapt the curriculum for mobile
/impeccable harden the interactive visualizers
```

## Optional CLI detector

Run the static detector from the repository root:

```bash
npx impeccable detect .
```

To scan the rendered local page, start the development server and scan its URL, for example:

```bash
npx impeccable detect http://localhost:3000
```

Use the actual local URL/port printed by the project's development server.

## Important boundaries

- Impeccable is a development-time tool. Do not add it to the browser bundle or production runtime.
- Run `npx impeccable install` in a local checkout. The installer detects the available coding agents and creates their project-specific skill/hook files.
- Review generated hook configuration before accepting it in an unfamiliar environment.
- Impeccable stores shared project design artifacts under `.impeccable/`; keep the documented shared artifacts and ignore ephemeral runtime state as described by the upstream project.
- The Vercel-hosted site is not the place to run the installer. Install from a local checkout, then commit the generated agent configuration and project context files.

## Upstream

- Repository: https://github.com/pbakaus/impeccable
- Documentation: https://impeccable.style/docs
- License: Apache-2.0
