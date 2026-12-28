# Working on Fine Design

- Keep the component library independent of browsers at import time. Return escaped markup from pure functions. Hosts own business logic. Use native controls and keep visible focus support.
- Scope CSS to the kit. Test both themes and long content before changing a shared token. Treat exported function names, data attributes, and semantic CSS tokens as public interfaces.
- Keep the default build dependency-free and the example offline. Use synthetic data. Preserve icon notices when updating the icon set. Keep host-specific setup in adapters.
- Every skill must stand alone and include its directory name in front matter. Never copy private notes, third-party skill packs, secrets, local configuration, or captures into the repository.
- Run `npm run verify` from the root with Node.js 22+ and Chrome. Report missing checks. Document intentional API changes and keep source and manifest versions aligned. Do not commit generated output.
