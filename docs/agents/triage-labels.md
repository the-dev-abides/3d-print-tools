# Triage labels

The skills use five triage roles. This table gives the label string that this repo uses for each role.

| Role in mattpocock/skills | Label in this repo | Meaning                                                               |
| ------------------------- | ------------------ | --------------------------------------------------------------------- |
| `needs-triage`            | `needs-triage`     | The maintainer must evaluate the issue.                               |
| `needs-info`              | `needs-info`       | The issue waits for more data from the reporter.                      |
| `ready-for-agent`         | `ready-for-agent`  | The issue is fully specified. An agent can do it without supervision. |
| `ready-for-human`         | `ready-for-human`  | A person must do the work.                                            |
| `wontfix`                 | `wontfix`          | No one will do the work.                                              |

When a skill names a role, use the label string from this table.
Apply the label to the GitHub issue with `gh issue edit <number> --add-label "<label>"`.

To change a label, edit the "Label in this repo" column.
