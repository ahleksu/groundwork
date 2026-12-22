# Judge setup

Groundwork pre-qualifies buyers for a Pag-IBIG Fund Affordable Housing Program loan in Jira Service Management. Fixed rules decide. Staff type the document values. A checker clears each warning.

You need a site with Jira Service Management. The Groundwork agent also needs Rovo.

## Install

1. Open the [installation link](https://developer.atlassian.com/console/install/feb82aeb-1b83-4ea0-906c-9585fd36c7f1?signature=AYABeCCWyijrHWToSjSmc5%2FSTSsAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBZHXEfrBrpCO0NeWISFaoYAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJBj%2BeYzGroVNfMA8AIBEIA7piuLlhVLGz70poJJii9skgCZES9EZ%2FQUrvSy2socfURtylcOp%2F%2BJTzaRc8%2BRrzfMV%2FknwatBfMwyKpwAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEKVtGgUCEc9VMNSyEaXrRBAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMhCA4dkPF%2F34tM7R%2BAgEQgDuAq13afMvPDNHvD8GRy3lzKso%2FSZaAURVXo9IayHNzr%2FZrrHUVW4%2BT%2BaYGgrhsLiUosvtgeYeN7E2LPAAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZGXDPB56mrvgLivUuIAQqMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyy7kA8AX52F0U9WyECARCAOwgjMyRM3VVYP3biT47L5i3yr146LdoW6%2BADOuLV7Z8yaqh0BdzVoM44kFWdJuswxp%2Bj%2BiZOBwealBHXAgAAAAAMAAAQAAAAAAAAAAAAAAAAADKk%2BBuP10BtLTLPFle9H2n%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKnXCW7oBUFhfEexbl90z%2FTd2E4VOzQmDgkjZmOFC62l9nhLxJtmscI8CFFUveywg2hYS030vt8EdPywUmwztZCIpA%3D&product=jira). Choose your site and Jira. Accept the permissions.
2. If the site has no service project, create one from the General service management template.

## Load the sample data

3. Open Apps, then Groundwork. Choose the service project and the request type "Ask a question". Select "Load sample data". The app creates the requests as you, so your account must be able to create requests in that project.
4. Check the list. It shows 13 invented buyers. Each rule fails for one buyer, and each warning opens for at least one buyer.

| Buyer | Result in the list | Blocked by |
| --- | --- | --- |
| Maria Santos | Pre-qualified | |
| Jose Ramirez | Not ready: 1 rule, 1 warning | R5, W3 |
| Liza Navarro | Not ready: 2 warnings | W2, W5 |
| Ramon Dela Cruz | Not ready: 1 rule | R1 |
| Angelica Bautista | Not ready: 1 rule | R2 |
| Rogelio Mendoza | Not ready: 1 rule | R3 |
| Cristina Villanueva | Not ready: 1 rule | R4 |
| Noel Aquino | Not ready: 1 rule | R6 |
| Jennifer Garcia | Not ready: 2 warnings | W1, W4 |
| Paolo Reyes | Not ready: 1 rule, 1 warning | R7, W6 |
| Eduardo Pascual | Not ready: 2 warnings | W7, W8 |
| Danilo Ocampo | Not ready: 2 warnings | W7, W8 |
| Rosalinda Tolentino | Ready to mark | |

The setup page after the load, with one line for each buyer. Here a checker already cleared the warnings of Liza Navarro (HA-3), so her line says "Pre-qualified".

<img src="images/sample-data.png" alt="The Groundwork page with the Load sample data button and a list of 13 buyers">

## Check one application as staff

5. Open Liza Navarro's request. Select the Groundwork button under the request title. The panel shows each rule with its arithmetic and its source, and two warnings.

   <img src="images/groundwork-button.png" alt="The Groundwork button under the title of the request" width="640">

   <img src="images/panel-rules-and-warnings.png" alt="The panel with seven rules, their arithmetic and sources, and two open warnings">

6. You need edit permission on the request for this step and the next one. Select "Clear with a reason" on each warning and type a reason. An empty reason is refused.

   <img src="images/empty-reason-refused.png" alt="The dialog refuses an empty reason and says: Type a reason to clear a warning" width="480">

   Then select "Mark pre-qualified". The panel shows your name and the time.

   <img src="images/pre-qualified.png" alt="Two cleared warnings with the reason, the name, and the time, and the pre-qualified mark">

7. Open Maria Santos's request and the Groundwork panel. On the "Typed values" tab, change the loan term to 40 and select Save. The result changes to "Not ready: 1 rule", and the mark is removed. The picture shows the same tab on Liza Navarro's request.

   <img src="images/typed-values.png" alt="The Typed values tab with the buyer facts" width="640">

## See what the buyer sees

8. On Jose Ramirez's request, select "View request in portal". The Groundwork panel shows what was received and "Monthly income: Please confirm it". It shows no warning.

   <img src="images/buyer-view.png" alt="The portal shows three received documents and one item to fix" width="640">

9. In the portal, start a new request of the type "Ask a question". The form has a "Housing loan pre-qualification" part. Fill it in and send. Open the new request as staff. The Groundwork panel shows the facts that the buyer typed. The request joins the lists after a staff member saves a value in the panel.

   <img src="images/portal-form.png" alt="The Housing loan pre-qualification part of the portal form" width="640">

## Other screens

### Queue page

Open Queues, then "Groundwork applications". The page lists what blocks each saved application in the project.

<img src="images/queue-page.png" alt="The queue page with 13 applications, their results, and what blocks each one">

### Rovo agent

Rovo chat has an agent named Groundwork. Open a request and ask "What blocks this buyer?". The agent explains results. It decides nothing.

<img src="images/rovo-answer.png" alt="The agent names a failed rule and an open warning, each with its source">

Ask for a follow-up message, and the agent drafts one. A person reads it and sends it.

<img src="images/rovo-draft.png" alt="The agent drafts a message that asks the buyer to confirm the monthly income">

### New documents

A new file on a saved application adds the label "New document to check" in the panel and the lists. The app reads no file.

## Data protection

- Each application record is in the Forge secret store, which adds encryption.
- The plain store holds the request key and one-way fingerprints of the ID number and the payment reference. It holds no name, birth date, or income.
- The panel shows only the last four characters of a saved ID number.
- The agent and the buyer view get no ID number, birth date, or income from the typed values. The agent does get the reason that a checker typed for a cleared warning.
- A person needs Jira edit permission on the request to save values, clear a warning, or mark the application pre-qualified.
- Warnings W7 and W8 name another buyer's request only when the person can see that request. Otherwise the panel says "another application".
- The app creates each sample request as the current user, so Jira checks that person's permissions.

`docs/specimens/` holds marked specimen ID cards and income documents for Maria, Jose, and Liza. Attach them to the sample requests to show a checker reading a document and typing its values.

<img src="images/paper-to-values.png" alt="A specimen passport beside the four values that staff type from it">
