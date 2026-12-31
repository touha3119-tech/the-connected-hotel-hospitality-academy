# GitHub and Cloudflare Deployment Handover

## Current release

- Project: **The Connected Hotel – Hospitality Academy**
- Frozen brand: **Option A — transparent gold-only monogram**
- Current release commit: `2e7ade48722c69ace1b596c9b2d446be8b2e3ce7`
- Current hosted preview: https://the-connected-hotel-hospitality-academy.creamypistachio4.chatgpt.site
- Required Node.js version: `22.13.0` or newer
- Languages: English `/en` and French `/fr`
- Access model: free, anonymous-compatible, no advertising and no mandatory registration

## Repository status

The working checkout is currently connected to the Sites source mirror. A GitHub repository has not yet been created or connected. The owner must complete that external account step before Cloudflare can build from GitHub.

Recommended repository name:

```text
the-connected-hotel-hospitality-academy
```

Recommended production branch: `main`.

## What is ready

- nine bilingual course families and learning paths;
- interactive calculators, assessments, local progress tracking, search, dictionary and resources;
- transparent logo assets and frozen navy/gold visual system;
- build and rendered-route tests;
- GitHub Actions quality workflow at `.github/workflows/quality.yml`;
- no required secrets for the public MVP;
- current source manifest in `.openai/hosting.json`.

## GitHub setup

1. Create the repository with the recommended name.
2. Push this checkout, including the current release commit, to the repository's `main` branch.
3. Keep the repository source and the foundation package together so the decision log and progress register remain versioned with the application.
4. Protect `main` after the first successful deployment. Require the quality workflow before merging pull requests.

Example commands after the owner has created the GitHub repository:

```bash
git remote add origin https://github.com/<OWNER>/the-connected-hotel-hospitality-academy.git
git push -u origin main
```

Do not place credentials in the repository, workflow file or `.env` files committed to Git.

## Cloudflare connection

Cloudflare's current guidance supports connecting a Pages project to GitHub for automatic branch deployments and pull-request previews. Cloudflare also currently directs new Git-connected web applications toward Workers Builds. Because this project uses Vinext with `worker/index.ts` and the Cloudflare Vite plugin, use the Worker-backed build path unless Cloudflare's dashboard explicitly validates a Pages preset for this source.

Configure the connected project as follows:

| Setting | Value |
|---|---|
| Source | The GitHub repository above |
| Production branch | `main` |
| Root directory | `/` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Node.js | `22.13.0` or newer |
| Required secrets | None for the current public MVP |
| Custom domain | None initially |

Do not force a static output directory such as `out` or `dist` until the connected Cloudflare build recognizes the Vinext Worker output. The existing `worker/index.ts` is part of the deployment contract.

## Preview and release process

1. Create a feature branch.
2. Make the change and update the progress register/decision log when it affects an approved decision.
3. Open a pull request into `main`.
4. Wait for `.github/workflows/quality.yml` to pass.
5. Inspect the Cloudflare preview deployment in English and French.
6. Review the relevant course, tool, resource or dictionary route.
7. Obtain owner approval.
8. Merge into `main` and verify the production URL.
9. Record the deployment commit and result in `outputs/the-connected-hotel-foundation-v0.1.0/10-progress-register.md`.

## Release validation gate

Before the first external launch, confirm:

- [x] `npm test` passes: 38 tests;
- [x] `npm run build` passes;
- [x] sixteen English/French core smoke routes return HTTP 200 locally;
- [x] the final gold-only logo is visible without a white background;
- [x] navigation and language switching are present;
- [x] downloadable resources are linked from the resource library;
- [ ] GitHub repository created and connected;
- [ ] Cloudflare preview deployment verified;
- [ ] responsive review at owner-approved desktop, tablet and mobile widths;
- [ ] accessibility review completed;
- [ ] rollback path tested;
- [ ] owner gives explicit external-launch approval.

## Important hosting note

The current `chatgpt.site` deployment is the validated review deployment. It is not a substitute for the requested GitHub/Cloudflare ownership handover. Keep it available until the external Cloudflare deployment has passed the release validation gate.

## Official references

- Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/configuration/git-integration/
- Cloudflare GitHub integration: https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
- Cloudflare build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/
- Cloudflare Git integration guide: https://developers.cloudflare.com/pages/get-started/git-integration/
