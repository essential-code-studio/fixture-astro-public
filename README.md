# fixture-astro-public

A staticsites.eu test fixture. Deploy it by hand through your own staticsites.eu MCP connection, in
the workspace Fixtures, as the matrix says. Do not change it for any other reason: a dependency update
is a deliberate ticket.

**Rows:** `astro-public`. The expected result for each is in
the [fixture matrix](https://github.com/essential-code-studio/deploy-me/blob/docs/test-fixtures/docs/testing/fixture-matrix.md)
(the matrix is the truth; this README names the rows only).

**What it proves:** a public repository builds through our GitHub App like a private one

**Proof:** a site that builds serves `/proof.json` and shows the same values on its page. Its build
runs `node proof.mjs` first (copied from `docs/testing/fixture-kit/` in staticsites.eu; do not edit
it here).

## Checklist

- [x] Lockfile committed (`package-lock.json`, made by npm 11.19.1).
- [x] Exact versions pinned in `package.json` (no `^` or `~`).
- [ ] Dependabot off (no `.github/dependabot.yml`; Dependabot alerts and security updates off in the
  repo settings). Not yet: the org's enforced security configuration "Dependabot only" keeps alerts
  and security updates on; an org owner must take this repo out of it.
- [ ] Team `fixture-testers` granted write access.
- [x] `proof.mjs` chained in the build script: `"build": "node proof.mjs && astro build"`.
