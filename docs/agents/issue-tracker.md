# Issue tracker: GitHub

The issues and the specs for this repo are GitHub issues in `the-dev-abides/3d-print-tools`.
Use the `gh` CLI for all operations. The `gh` CLI is the command-line tool of GitHub.
Run `gh` in a clone of the repo. Then `gh` finds the repo from the git remote.

## Conventions

- **Create an issue**: `gh issue create --title "..." --body-file <file>`.
- **Read an issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List the issues**: `gh issue list --state open --json number,title,body,labels,comments`. Add `--label` and `--state` filters as necessary.
- **Make a sub-issue**: `gh issue create --parent <parent> ...`. For an issue that exists, use `gh issue edit <parent> --add-sub-issue <child>`.
- **Comment on an issue**: `gh issue comment <number> --body "..."`.
- **Apply a label**: `gh issue edit <number> --add-label "..."`.
- **Remove a label**: `gh issue edit <number> --remove-label "..."`.
- **Close an issue**: `gh issue close <number> --comment "..."`.

A spec is one issue. The title of a spec starts with `Spec:`.
Each ticket of a spec is a sub-issue of the spec issue.
See `triage-labels.md` for the label strings.

## Blocking

Record that one issue blocks a different issue with the issue dependencies of GitHub.
First get the database id of the blocking issue. The database id is not the issue number.

```
gh api repos/the-dev-abides/3d-print-tools/issues/<blocker-number> --jq .id
gh api --method POST repos/the-dev-abides/3d-print-tools/issues/<blocked-number>/dependencies/blocked_by -F issue_id=<blocker-database-id>
```

Also write a `**Blocked by:** #<n>, #<n>` line near the top of the issue body.
An issue is unblocked when each blocking issue is closed.

## Pull requests as a triage surface

**PRs as a request surface: no.**

If this repo starts to treat external pull requests as feature requests, set this flag to `yes`. The `/triage` skill reads this flag.

When the flag is `yes`, pull requests use the same labels and states as issues:

- **Read a pull request**: `gh pr view <number> --comments`. Use `gh pr diff <number>` for the diff.
- **List the external pull requests**: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- **Comment, label, or close**: `gh pr comment`, `gh pr edit --add-label`, `gh pr edit --remove-label`, `gh pr close`.

Issues and pull requests share one set of numbers. Thus `#42` can be an issue or a pull request.
Try `gh pr view 42` first. If that fails, use `gh issue view 42`.

## When a skill says "publish to the issue tracker"

Create a GitHub issue.

## When a skill says "fetch the relevant ticket"

Read the issue with the command in **Read an issue** above.

## Wayfinding operations

The `/wayfinder` skill uses these operations. The map is one issue. Each ticket is one sub-issue of the map.

- **Map**: one issue with the label `wayfinder:map`. The body contains the Notes, the Decisions-so-far, and the Fog sections. Create the label if it does not exist.
- **Child ticket**: a sub-issue of the map. Write the question in the body.
- **Type**: the label `wayfinder:<type>` records the ticket type. The types are `research`, `prototype`, `grilling`, and `task`. Create the label if it does not exist.
- **Blocking**: use the issue dependencies from the **Blocking** section above.
- **Frontier**: list the open sub-issues of the map. Remove each issue that has an open blocking issue or an assignee. Use the first issue in map sequence.
- **Claim**: before you start work, run `gh issue edit <n> --add-assignee @me`.
- **Resolve**: add the answer with `gh issue comment <n> --body "<answer>"`. Then run `gh issue close <n>`. Then add a short summary and a link to the Decisions-so-far section of the map.
