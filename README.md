![Groundwork: a family in front of a house that stands on a clay-colored foundation line](brand/banner.png)

# Groundwork

Housing loan pre-qualification for low-income buyers, in Jira Service Management, with a Rovo agent.

Groundwork is a Forge app for the staff of a socialized housing developer in the Philippines. Socialized housing is the lowest price tier of housing that the law defines. The app checks a buyer's application against the public Pag-IBIG Fund rules before the staff endorse the loan. Pag-IBIG Fund is the state housing fund.

This is an entry for Atlassian Codegeist 2026, in the category Apps for Specialized Industries. All buyers and documents in this repository are invented.

## The problem

A buyer can afford the house and still wait, because one date is wrong or one photocopy is missing. In 2024, the chief executive of Pag-IBIG Fund named borrower compliance with documents as the reason that loan releases were behind target ([Philippine Star](https://philstar.com/business/2024/09/17/2385732/compliance-woes-stall-pag-ibig-home-loan-releases), Sep 17, 2024).

## What the app does

| Screen | What it shows |
| --- | --- |
| ![Seven rules with their arithmetic and sources](brand/devpost/1-rules.png) | **Fixed rules check the file.** Staff type the document values. Seven rules show their arithmetic and their public source. |
| ![Two open warnings](brand/devpost/2-warn.png) | **A warning is a reason to look.** Eight checks compare the values. A person clears each warning with a written reason. |
| ![The buyer view in the portal](brand/devpost/3-buyer.png) | **The buyer sees what to do next.** The portal lists the items to fix. It shows no warning. |
| ![The Rovo agent names a failed rule and an open warning](brand/devpost/4-rovo.png) | **The Rovo agent explains and drafts.** It reads the results of the fixed rules. It decides nothing and changes nothing. |
| ![A queue page with 13 applications](brand/devpost/5-queue.png) | **The team sees every application.** One queue page lists each result and what blocks it. |

## Atlassian products

| Product | How Groundwork uses it |
| --- | --- |
| Jira Service Management | The request, the queue page, the portal form, and the buyer view |
| Forge | Five UI Kit screens, the rules, the storage, and an attachment trigger |
| Rovo | One agent with four actions that read rule results and buyer items |

The app calls no service outside Atlassian.

## Try it

[docs/judge-setup.md](docs/judge-setup.md) has the steps from the installation link to a pre-qualified buyer. The setup page has one button that loads 13 invented buyers.

## Run it from source

You need:

- Node.js 24, the version that the app runs on
- the [Forge CLI](https://developer.atlassian.com/platform/forge/set-up-forge/), signed in with `forge login`
- an Atlassian site with Jira Service Management, where you are an admin

Check the code first. These steps need no Atlassian account.

```bash
cd app
npm ci
npm test
npm run lint
```

`npm ci` installs the exact versions in `package-lock.json`. The test run ends with 30 passed tests.

Then deploy your own copy.

```bash
forge register
forge lint
forge deploy
forge install
```

`forge register` gives your copy its own app ID and writes it to `app/manifest.yml`. The app ID in this repository belongs to ahleksu.dev, so you cannot deploy to it. `forge install` asks for the product and the site. Choose Jira Service Management.

After the installation, follow [docs/judge-setup.md](docs/judge-setup.md) from the part "Load the sample data".

## Repository

| Path | Content |
| --- | --- |
| `app/src/core/` | Rules, warnings, and sample buyers. Plain JavaScript that calls no product. |
| `app/src/backend/` | Storage, Jira calls, and permission checks |
| `app/src/frontend/` | The five screens |
| `app/src/rovo.js` | The four actions of the Rovo agent |
| `app/tests/` | 30 tests |
| `brand/` | Logo, app icon, and pictures for Devpost and YouTube |
| `docs/` | Setup guide, rules, data model, and sources |

## Documents

- [docs/judge-setup.md](docs/judge-setup.md): install the app and try each screen
- [docs/data.md](docs/data.md): buyer facts, rules, warnings, and sample buyers
- [docs/references.md](docs/references.md): the public source of each rule
- [docs/privacy-policy.md](docs/privacy-policy.md) and [docs/terms.md](docs/terms.md)
- [docs/credits.md](docs/credits.md): photos, sound, and fonts in the video and the slides

## Limits

Groundwork pre-qualifies. Pag-IBIG Fund makes the loan decision. The app checks some of the fund's conditions, not all of them. Do not enter real personal data in a test site.

## License

The code, the documents, the logo, and the drawings are under the [MIT license](LICENSE). Copyright 2026 ahleksu.dev.

The license does not cover these items:

- The photos in the video and the slides are not in this repository. Each one has its own license in [docs/credits.md](docs/credits.md).
- The npm packages have their own licenses. Atlassian publishes the `@forge` packages under its own terms.
- Pag-IBIG Fund, Atlassian, Jira, Forge, and Rovo are names of their owners. Groundwork is independent of both organizations.

## Contact

[help@ahleksu.dev](mailto:help@ahleksu.dev)
