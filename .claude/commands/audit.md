Run a security audit on the project dependencies, fix vulnerabilities, then verify nothing is broken.

1. Run `npm audit` and report the vulnerabilities found (severity, package name, description).
2. Run `npm audit fix` to automatically fix the vulnerabilities.
3. If `npm audit fix` reports vulnerabilities that require `--force`, list them and ask the user before proceeding — force updates can introduce breaking changes.
4. Run `npm run test` and report results.
5. Summarize what was fixed and whether all tests pass.
