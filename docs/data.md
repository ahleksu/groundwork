# Data

Dec 22, 2026. All people, employers, and numbers in the samples are invented. The rule values come from `docs/references.md`, which names the official circular for each one.

The first version covers one loan program: the Pag-IBIG Fund Affordable Housing Program, under Circular No. 495 of June 17, 2026. The regular loan and the Expanded 4PH program have other values and are out of scope.

## What the app stores for each application

| Group | Fields | Entered by |
| --- | --- | --- |
| Buyer facts | Full name, birth date, buyer type, household staff (yes or no), declared gross monthly income, months of Pag-IBIG savings, lump sum covers the shortfall (yes or no), location (NCR or outside) | Buyer in the portal form, or staff in the panel |
| Unit | Unit type (house and lot, condominium of 3 to 5 floors, condominium above 5 floors), floor area in square meters, price, loan amount, loan term in years | Staff |
| Reservation | Payment reference ID. The receipt is an attachment. The app handles no money. | Staff |
| Document values | See the next table | Checker |
| Cleared warnings | Warning, the two values that conflict, who cleared it, reason, time | Checker |
| Result | The pre-qualified mark, who set it, time | Checker |

The app does not store rule results or open warnings. It computes them again each time someone opens the application.

A person needs Jira edit permission on the request to save values, clear a warning, or mark the application pre-qualified.

Each group and each document keeps who saved it last and when. This leaves room for a later version that reads values from files, with a person who confirms them.

## Buyer types and documents

Source: checklist form HQP-HLF-727, version 05 of November 2026. The first version tracks the documents below. The full checklist has more conditional documents, and they are out of scope.

| Document | Locally employed | Self-employed | Overseas worker | Values that the checker types |
| --- | --- | --- | --- | --- |
| Government ID | Required | Required | Required | Name, birth date, ID type, ID number |
| Proof of income, one of: certificate of employment and compensation, income tax return (BIR Form 2316), or payslip | Required | No | No | Document kind, employer, gross monthly income, document date |
| Income tax return (BIR Form 1701) | No | Required | No | Annual income, tax year |
| Business permit or registration | No | Required | No | Business name, date |
| Employment contract or certificate of employment and compensation | No | No | Required | Employer, gross monthly income, document date, employer ID copy attached (yes or no) |

The official checklist asks for one government ID. A second ID is optional in the app. When the buyer gives one, the app compares the two.

A checker reads the paper and types its values. After a save, the panel shows only the last four characters of the ID number.

<img src="images/paper-to-values.png" alt="A specimen passport beside the four values that staff type from it">

## Rules

| ID | Rule | Passes when | Value | Source |
| --- | --- | --- | --- | --- |
| R1 | Age at application | Age is 65 or less | 65 | Circular 495 |
| R2 | Loan term | Term is 30 years or less, and age plus term is 70 or less | 30 and 70 | Circular 495 |
| R3 | Savings | Months of savings are 12 or more. A lump sum can cover a shortfall. | 12 | Circular 495 |
| R4 | Price ceiling | Price is at or under the ceiling for the unit type and floor area | See the next table | Circular 485 |
| R5 | Income limit | Declared gross monthly income is below the limit for the location. Overseas workers are exempt. | P47,855.82 in NCR, P34,685.82 outside | Pag-IBIG program page. The circular says only "7th income decile". |
| R6 | Payment share of income | Monthly payment is 35% of declared gross monthly income or less | 35%, at 3% a year for the first 5 years | Circular 495 |
| R7 | Documents complete | Every required document for the buyer type has its values | None | App rule |

R6 uses the standard loan payment formula with the loan amount, the yearly rate, and the term.

The panel shows the arithmetic of each rule beside its source. In this example, R6 divides a payment of P4,005.24 by an income of P28,000. The result is 14.3%, which is under the limit of 35%.

<img src="images/panel-rules-and-warnings.png" alt="The panel with seven rules, their arithmetic and sources, and two open warnings">

Price ceilings for R4:

| Unit type | 24 to 26 square meters | 27 square meters or more |
| --- | --- | --- |
| House and lot | P844,440 | P950,000 |
| Condominium, 3 to 5 floors | P1,280,000 | P1,500,000 |
| Condominium, above 5 floors | P1,600,000 | P1,800,000 |

Out of scope: the extra amount for condominiums in NCR and some cities, which depends on the land value.

## Warnings

A warning compares two values and names both. A warning is a reason for a person to look. It is not a finding of fraud.

To clear a warning, a checker types what they checked. The app keeps the reason, the name, and the time.

<img src="images/pre-qualified.png" alt="Two cleared warnings with the reason, the name, and the time, and the pre-qualified mark">

| ID | Warning | Compares | Basis |
| --- | --- | --- | --- |
| W1 | Name differs | Request form and each ID | The checklist asks for an affidavit when personal details do not match |
| W2 | Birth date differs | Request form and each ID | Same |
| W3 | Income differs by more than 10% | Declared income and the income document | App rule |
| W4 | Document is old | Payslip older than 3 months. Overseas worker contract or certificate older than 12 months. | Checklist form |
| W5 | Employer ID copy is missing | Overseas household staff certificate without the employer's ID or passport copy | Checklist form |
| W6 | ID number has the wrong pattern | ID number against the pattern for its ID type | App rule |
| W7 | Same ID number under another buyer | All other saved applications | App rule |
| W8 | Same payment reference ID under another buyer | All other saved applications | App rule |

No screen changes the 10% in W3 or a rule value. The values are in `app/src/core/rules-data.js`.

W7 and W8 name the other request only when the person can see that request. Otherwise the panel says "another application".

## Sample buyers

The full records of the 13 buyers are in `docs/sample-data.json`. "Load sample data" creates one request for each buyer as the current user.

| Buyer | Type | Story | Expected result |
| --- | --- | --- | --- |
| Maria Santos | Locally employed, outside NCR | All values agree and every rule passes | Pre-qualified |
| Jose Ramirez | Self-employed, NCR | Declared income is over the income limit, and the tax return shows a lower income | R5 fails, W3 open |
| Liza Navarro | Overseas household worker, outside NCR | The certificate has no employer ID copy, and the birth date on her ID differs from the form by one digit. | W2 and W5 open |
| Ramon Dela Cruz | Locally employed, NCR | Age is 66 | R1 fails |
| Angelica Bautista | Locally employed, outside NCR | Age 45 plus a term of 30 years is 75 | R2 fails |
| Rogelio Mendoza | Self-employed, outside NCR | 8 months of savings and no lump sum | R3 fails |
| Cristina Villanueva | Locally employed, outside NCR | Price is P900,000 for 25 square meters, and the ceiling is P844,440 | R4 fails |
| Noel Aquino | Locally employed, outside NCR | The payment is 36.4% of the income | R6 fails |
| Jennifer Garcia | Locally employed, NCR | Married name on the passport, and a payslip that is 120 days old | W1 and W4 open |
| Paolo Reyes | Overseas worker, outside NCR | Contract with no employer and no date, and a license number with no hyphens | R7 fails, W6 open |
| Eduardo Pascual | Locally employed, outside NCR | Same ID number and payment reference ID as Danilo Ocampo | W7 and W8 open |
| Danilo Ocampo | Locally employed, outside NCR | Same ID number and payment reference ID as Eduardo Pascual | W7 and W8 open |
| Rosalinda Tolentino | Overseas worker, NCR | All values agree, and nobody has marked the application | Ready to mark |
