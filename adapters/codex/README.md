# Fine Design in Codex

Read the skill files first. From this kit run the following, replacing the example project path.

```sh
node tools/install-skills.mjs --dry-run ../my-project
node tools/install-skills.mjs ../my-project
```

Open the destination project. Verify that `.agents/skills/fine-design-review/SKILL.md` is present. If it appears in the skill picker, invoke it there. Otherwise explicitly include the path in the task.

> Use .agents/skills/fine-design-brief/SKILL.md to specify a reversible local change, its confirmation and its failure state. Return a one-page brief and stop before implementation.

The installer copies Markdown only. It leaves global settings, host instructions, permissions and credentials untouched. An existing destination stops installation. To uninstall, remove only the copied skill folders after checking for local edits.
