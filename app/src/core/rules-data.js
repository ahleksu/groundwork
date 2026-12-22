// Every rule value lives here, with its source and the date of the source.
// The values come from docs/references.md. No screen edits them.

export const SOURCES = {
  C495: {
    name: 'Pag-IBIG Fund Circular No. 495',
    date: 'June 17, 2026',
    url: 'https://www.pagibigfund.gov.ph/documents/Circular%20No.%20495%20-%20Omnibus%20Guidelines%20on%20the%20Pag-IBIG%20Fund%20Affordable%20Housing%20Program%20(AHP).pdf',
  },
  C485: {
    name: 'Pag-IBIG Fund Circular No. 485',
    date: 'January 12, 2026',
    url: 'https://www.pagibigfund.gov.ph/documents/Circular%20No.%20485%20-%20Adjusted%20Price%20Ceiling%20for%20Socialized%20Subdivision%20and%20Condominium%20Projects.pdf',
  },
  AHP: {
    name: 'Pag-IBIG Fund page, Affordable Housing Loan',
    date: 'read December 22, 2026',
    url: 'https://www.pagibigfund.gov.ph/AffordableHousingLoan.html',
  },
  HLF727: {
    name: 'Checklist form HQP-HLF-727, version 05',
    date: 'November 2026',
    url: 'https://www.pagibigfund.gov.ph/documents/HLF727_ChecklistRequirementsWindow1.pdf',
  },
  APP: { name: 'Groundwork app rule', date: 'December 22, 2026', url: '' },
};

export const RULES = {
  R1: { title: 'Age at application', maxAge: 65, source: 'C495' },
  R2: { title: 'Loan term', maxTermYears: 30, maxAgeAtEnd: 70, source: 'C495' },
  R3: { title: 'Savings', minMonths: 12, source: 'C495' },
  R4: {
    title: 'Price ceiling',
    source: 'C485',
    // [ceiling for 24 to 26 sq m, ceiling for 27 sq m or more]
    ceilings: {
      houseAndLot: [844440, 950000],
      condoLow: [1280000, 1500000],
      condoHigh: [1600000, 1800000],
    },
    minFloorArea: 24,
    largeFloorArea: 27,
  },
  R5: { title: 'Income limit', limits: { NCR: 47855.82, outside: 34685.82 }, source: 'AHP' },
  R6: { title: 'Payment share of income', maxShare: 0.35, yearlyRate: 0.03, source: 'C495' },
  R7: { title: 'Documents complete', source: 'APP' },
};

export const WARNINGS = {
  W1: { title: 'Name differs', source: 'HLF727' },
  W2: { title: 'Birth date differs', source: 'HLF727' },
  W3: { title: 'Income differs by more than 10%', maxDifference: 0.1, source: 'APP' },
  W4: { title: 'Document is old', payslipMonths: 3, overseasMonths: 12, source: 'HLF727' },
  W5: { title: 'Employer ID copy is missing', source: 'HLF727' },
  W6: { title: 'ID number has the wrong pattern', source: 'APP' },
  W7: { title: 'Same ID number under another buyer', source: 'APP' },
  W8: { title: 'Same payment reference ID under another buyer', source: 'APP' },
};

// W6 patterns. These are app rules, not official formats.
export const ID_TYPES = {
  passport: { label: 'Passport', pattern: /^[A-Z]\d{7}[A-Z]$/, hint: 'one letter, seven digits, one letter' },
  nationalId: { label: 'National ID', pattern: /^\d{4}-?\d{4}-?\d{4}-?\d{4}$/, hint: '16 digits' },
  driversLicense: { label: "Driver's license", pattern: /^[A-Z]\d{2}-\d{2}-\d{6}$/, hint: 'like N01-23-456789' },
};

export const BUYER_TYPES = { local: 'Locally employed', selfEmployed: 'Self-employed', overseas: 'Overseas worker' };
export const UNIT_TYPES = {
  houseAndLot: 'House and lot',
  condoLow: 'Condominium, 3 to 5 floors',
  condoHigh: 'Condominium, above 5 floors',
};

// The documents that each buyer type must have, and the values of each document.
export const REQUIRED_DOCUMENTS = {
  local: ['governmentId', 'proofOfIncome'],
  selfEmployed: ['governmentId', 'itr1701', 'businessPermit'],
  overseas: ['governmentId', 'overseasProof'],
};

export const DOCUMENTS = {
  governmentId: { label: 'Government ID', fields: ['name', 'birthDate', 'idType', 'idNumber'] },
  secondId: { label: 'Second ID', fields: ['name', 'birthDate', 'idType', 'idNumber'] },
  proofOfIncome: { label: 'Proof of income', fields: ['kind', 'employer', 'grossMonthlyIncome', 'documentDate'] },
  itr1701: { label: 'Income tax return (BIR Form 1701)', fields: ['annualIncome', 'taxYear'] },
  businessPermit: { label: 'Business permit or registration', fields: ['businessName', 'date'] },
  overseasProof: {
    label: 'Employment contract or certificate',
    fields: ['kind', 'employer', 'grossMonthlyIncome', 'documentDate', 'employerIdCopyAttached'],
  },
};
