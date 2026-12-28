# Storybook adapter

This optional HTML CSF module exposes **Light**, **Dark** and **Offline** stories. It assumes an existing Storybook installation with an HTML renderer and CSS imports.

1. Keep the relative layout of `packages/` and `adapters/`.
2. Add a path to `adapters/storybook/FineDesign.stories.js` to the host's story discovery patterns. Resolve it relative to the host configuration.
3. Start the host's local Storybook. Verify both theme stories with keyboard focus on the action. Cancel, reopen, then confirm. In Offline the action must remain disabled.
4. If the host already provides a Storybook MCP integration, use the read-only story listing and preview tools to inspect these stories. Verify the catalog belongs to this project before connecting.

The base kit does not start a server, install a renderer or enable MCP automatically. Host integration needs a separate smoke test. The standalone browser checks cover the local example.
