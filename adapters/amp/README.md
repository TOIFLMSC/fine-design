# Fine Design in Amp

Review the Markdown files in `skills/` before copying them. From the kit root run the following against the target project directory. Replace the example path with your own.

```sh
node tools/install-skills.mjs --dry-run ../my-project
node tools/install-skills.mjs ../my-project
```

Open that exact folder in Amp. Start a new thread and check the available skills. If project skill discovery is unavailable, point the thread at the specific file under `.agents/skills/`. No account connection or MCP server is needed to read the workflow.

Try this prompt in a thread with access to a local example.

> Read .agents/skills/fine-design-review/SKILL.md. Review the local example in light and dark modes. Exercise cancel, immediate reopen and confirm. Report observed behavior, evidence and missing checks. Do not edit files.

Use the host's browser or the project's automated tests. Report any unavailable tools. Keep access to external services disabled for an offline review.
