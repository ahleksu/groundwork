![Groundwork: a family in front of a house that stands on a clay-colored foundation line](brand/banner.png)

# Groundwork

Housing loan pre-qualification for low-income buyers, in Jira Service Management, with a Rovo agent.

Groundwork is a Forge app for the staff of a socialized housing developer in the Philippines. Socialized housing is the lowest price tier of housing that the law defines. The app checks a buyer's application against the public Pag-IBIG Fund rules before the staff endorse the loan. Pag-IBIG Fund is the state housing fund.

This is an entry for Atlassian Codegeist 2026, in the category Apps for Specialized Industries. All buyers and documents in this repository are invented.

## The problem

A buyer can afford the house and still wait, because one date is wrong or one photocopy is missing. In 2024, the chief executive of Pag-IBIG Fund named borrower compliance with documents as the reason that loan releases were behind target ([Philippine Star](https://philstar.com/business/2024/09/17/2385732/compliance-woes-stall-pag-ibig-home-loan-releases), Sep 17, 2024).

## What the app does

### Fixed rules check the file

Staff type the document values. Seven rules show their arithmetic and their public source. Eight checks then compare the values with each other and open a warning when two do not match.

![The panel with seven rules, their arithmetic and sources, and two open warnings](docs/images/panel-rules-and-warnings.png)

### A person clears each warning

A warning is a reason to look. The checker must type what they checked. The reason, the name, and the time stay on the application.

![Two cleared warnings with the reason, the name, and the time, and the pre-qualified mark](docs/images/pre-qualified.png)

### The buyer sees what to do next

The customer portal lists what was received and what to fix. It shows no warning.

<img src="docs/images/buyer-view.png" alt="The portal shows three received documents and one item to fix" width="640">

### The Rovo agent explains and drafts

The agent reads the results of the fixed rules. It decides nothing and changes nothing.

![The agent names a failed rule and an open warning, each with its source](docs/images/rovo-answer.png)

### The team sees every application

One queue page lists each result and what blocks it.

![The queue page with 13 applications, their results, and what blocks each one](docs/images/queue-page.png)

## Atlassian products

| Product | How Groundwork uses it |
| --- | --- |
| Jira Service Management | The request, the queue page, the portal form, and the buyer view |
| Forge | Five UI Kit screens, the rules, the storage, and an attachment trigger |
| Rovo | One agent with four actions that read rule results and buyer items |

The app calls no service outside Atlassian.

## Install

1. [Install Groundwork on your Jira site](https://developer.atlassian.com/console/install/feb82aeb-1b83-4ea0-906c-9585fd36c7f1?signature=AYABeCCWyijrHWToSjSmc5%2FSTSsAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBZHXEfrBrpCO0NeWISFaoYAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJBj%2BeYzGroVNfMA8AIBEIA7piuLlhVLGz70poJJii9skgCZES9EZ%2FQUrvSy2socfURtylcOp%2F%2BJTzaRc8%2BRrzfMV%2FknwatBfMwyKpwAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEKVtGgUCEc9VMNSyEaXrRBAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMhCA4dkPF%2F34tM7R%2BAgEQgDuAq13afMvPDNHvD8GRy3lzKso%2FSZaAURVXo9IayHNzr%2FZrrHUVW4%2BT%2BaYGgrhsLiUosvtgeYeN7E2LPAAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZGXDPB56mrvgLivUuIAQqMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyy7kA8AX52F0U9WyECARCAOwgjMyRM3VVYP3biT47L5i3yr146LdoW6%2BADOuLV7Z8yaqh0BdzVoM44kFWdJuswxp%2Bj%2BiZOBwealBHXAgAAAAAMAAAQAAAAAAAAAAAAAAAAADKk%2BBuP10BtLTLPFle9H2n%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKnXCW7oBUFhfEexbl90z%2FTd2E4VOzQmDgkjZmOFC62l9nhLxJtmscI8CFFUveywg2hYS030vt8EdPywUmwztZCIpA%3D&product=jira). You need Jira Service Management and admin rights on the site.
2. Open Apps, then Groundwork. Choose a service project and select "Load sample data". You get 13 invented buyers.
3. Open Liza Navarro's request. Clear her two warnings with a reason and mark her pre-qualified.

[docs/judge-setup.md](docs/judge-setup.md) has every step with a picture, and the expected result of each buyer. The [demo video](https://youtu.be/L7uA8ajrW78) shows the same steps in 4 minutes.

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
| `docs/` | Setup guide, rules, data model, sources, and screenshots |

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
