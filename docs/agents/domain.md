# Domain docs

This file tells the engineering skills how to use the domain documentation of this repo.

## Layout

This repo is single-context. It has one glossary and one directory of architecture decision records (ADRs).
An ADR is a short file that records one design decision and the reason for it.

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-<decision-slug>.md
│   └── 0002-<decision-slug>.md
└── src/
```

## Before you explore the code

- Read `GLOSSARY.md` at the repo root.
- Read the ADRs in `docs/adr/` that apply to the area of your work.

If these files do not exist, continue without a message. Do not suggest that the user creates them.
The `/domain-modeling` skill creates them when a term or a decision is resolved.

## Use the glossary terms

When your output names a domain concept, use the term from `GLOSSARY.md`.
This applies to issue titles, refactor proposals, hypotheses, and test names.
Do not use a synonym that the glossary tells you not to use.

If the glossary does not contain the concept, there are two possible causes:

- You made a term that the project does not use. Think again about the term.
- The glossary has a gap. Record the gap for the `/domain-modeling` skill.

## Report ADR conflicts

If your output contradicts an ADR, say so. Do not override the ADR without a message.
Name the ADR, and give the reason to open the decision again.
