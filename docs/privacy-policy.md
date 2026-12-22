# Groundwork privacy policy

Effective December 23, 2026.

Groundwork is an Atlassian Forge app by ahleksu.dev. It helps staff pre-qualify housing loan buyers in Jira Service Management. This version is for demonstration. All sample buyers are invented. Do not enter real personal data.

## What the app stores

- **Buyer facts:** full name, birth date, buyer type, place of work, declared income, and months of Pag-IBIG savings.
- **Loan and unit details:** unit type, floor area, price, loan amount, loan term, and payment reference ID.
- **Typed document values:** names, birth dates, ID types and numbers, employer names, income, business names, and document dates.
- **Decisions:** the reason for each cleared warning, the compared values, and the pre-qualified mark.
- **Activity:** the Atlassian account ID of the person who saved a value or made a decision, and the time.

The app does not read or copy the files attached to a request. Attached files stay in Jira.

## Where the data is

- **Forge secret store.** It holds the full application record. Atlassian encrypts this store.
- **Forge plain store.** It holds an index with the request key and SHA-256 hashes of the ID numbers and the payment reference. It also holds the request keys of the sample buyers. It holds no name, birth date, or income.
- **Jira.** Facts that a buyer types in the portal form are saved as a property of the Jira request. Jira also holds the request itself.
- **Forge logs.** If an action fails, the app writes the error message to its logs. The message can include a request key.

## Who can read it

- **Staff** with a Jira license can read an application if Jira lets them see the request. To change it, they must have permission to edit the request. After a save, the panel shows only the last four characters of an ID number.
- **The buyer** can see the application status, the document names, and the items to send or confirm. The buyer view shows no warning text.
- **The Rovo agent**, if the site uses Rovo, gets rule results, warning titles, the reasons for cleared warnings, and the buyer's list of items. The app does not send it the stored ID numbers, birth dates, or income. A reason is free text, so staff must not type personal data in it.
- **The app developer**, ahleksu.dev, can read the app logs and the plain store of an installation if Atlassian gives access to them in the developer console.

## Sharing

The app sends no data to a service outside Atlassian. It calls only Jira and Jira Service Management, and it uses Forge storage. The developer does not sell the data or use it for advertising.

Atlassian runs Forge, Jira, and Rovo. The [Atlassian privacy policy](https://www.atlassian.com/legal/privacy-policy) covers that processing.

## How data is deleted

- **One value:** staff with edit permission can clear or replace a typed value in the panel.
- **One application:** the app has no function that deletes a whole record. If you delete the Jira request, the record stays in Forge storage.
- **All data in Forge storage:** a site admin can uninstall the app. Atlassian then keeps the data for 28 days before deletion, as its [data lifecycle page](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/) states.
- **Data in Jira:** requests and attached files stay in Jira after an uninstall. A site admin manages them there.

## Contact

Send questions and requests about your data to help@ahleksu.dev.
