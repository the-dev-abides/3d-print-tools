# Issue tracker: local Markdown

The issues and the specs for this repo are Markdown files in `.scratch/`.
The repo has no remote. When the repo gets a remote, run the setup skill again to change the tracker.

## Conventions

- Use one directory for each feature: `.scratch/<feature-slug>/`.
- Write the spec in `.scratch/<feature-slug>/spec.md`.
- Write one file for each ticket: `.scratch/<feature-slug>/issues/<NN>-<slug>.md`.
- Start the ticket numbers at `01`.
- Do not write one combined file for all the tickets.
- Record the triage state in a `Status:` line near the top of each issue file. See `triage-labels.md` for the label strings.
- Add comments and conversation history at the bottom of the file, below a `## Comments` heading.

## When a skill says "publish to the issue tracker"

Create a new file in `.scratch/<feature-slug>/`. If the directory does not exist, create it.

## When a skill says "fetch the relevant ticket"

Read the file at the given path. The user usually gives the path or the issue number.

## Wayfinding operations

The `/wayfinder` skill uses these operations. The map is one file. Each ticket is one child file.

- **Map**: `.scratch/<effort>/map.md`. The body contains the Notes, the Decisions-so-far, and the Fog sections.
- **Child ticket**: `.scratch/<effort>/issues/NN-<slug>.md`. Start the numbers at `01`. Write the question in the body.
- **Type**: a `Type:` line records the ticket type. The types are `research`, `prototype`, `grilling`, and `task`.
- **Status**: a `Status:` line records `claimed` or `resolved`.
- **Blocking**: a `Blocked by: NN, NN` line near the top lists the blocking tickets. A ticket is unblocked when each listed ticket is `resolved`.
- **Frontier**: find the files in `.scratch/<effort>/issues/` that are open, unblocked, and not claimed. Use the file with the lowest number.
- **Claim**: before you start work, set `Status: claimed` and save the file.
- **Resolve**: add the answer below an `## Answer` heading. Set `Status: resolved`. Then add a short summary and a link to the Decisions-so-far section of `map.md`.
