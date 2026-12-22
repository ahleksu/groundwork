// One field of a form, drawn from a short description. The staff panel and the portal form both use it.
import React from 'react';
import { Checkbox, DatePicker, Label, Select, Stack, Textfield } from '@forge/react';
import { BUYER_TYPES, ID_TYPES, UNIT_TYPES } from '../core/rules-data.js';

const options = (map) => Object.entries(map).map(([value, label]) => ({ value, label: typeof label === 'string' ? label : label.label }));

export const OPTIONS = {
  buyerType: options(BUYER_TYPES),
  unitType: options(UNIT_TYPES),
  idType: options(ID_TYPES),
  location: [
    { value: 'NCR', label: 'National Capital Region (Metro Manila)' },
    { value: 'outside', label: 'Outside the National Capital Region' },
  ],
  incomeKind: [
    { value: 'payslip', label: 'Payslip' },
    { value: 'certificate', label: 'Certificate of employment and compensation' },
    { value: 'itr2316', label: 'Income tax return (BIR Form 2316)' },
  ],
  overseasKind: [
    { value: 'contract', label: 'Employment contract' },
    { value: 'certificate', label: 'Certificate of employment' },
  ],
};

// field: { name, label, type: 'text' | 'number' | 'date' | 'select' | 'checkbox', options }
export const Field = ({ field, value, onChange, idPrefix }) => {
  const id = `${idPrefix}-${field.name}`;
  if (field.type === 'checkbox') {
    return <Checkbox label={field.label} isChecked={value === true} onChange={(e) => onChange(e.target.checked)} />;
  }
  let input;
  if (field.type === 'select') {
    const list = OPTIONS[field.options];
    input = (
      <Select inputId={id} options={list} value={list.find((o) => o.value === value) || null} onChange={(o) => onChange(o ? o.value : '')} placeholder="Choose" />
    );
  } else if (field.type === 'date') {
    input = <DatePicker id={id} value={value || ''} onChange={(v) => onChange(v || '')} dateFormat="YYYY-MM-DD" placeholder="YYYY-MM-DD" />;
  } else {
    input = (
      <Textfield
        id={id}
        type={field.type === 'number' ? 'number' : 'text'}
        // Not a controlled value: UI Kit writes it back late, and fast typing loses letters.
        defaultValue={value === undefined || value === null ? '' : String(value)}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  return (
    <Stack space="space.050">
      <Label labelFor={id}>{field.label}</Label>
      {input}
    </Stack>
  );
};

export const BUYER_FIELDS = [
  { name: 'fullName', label: 'Full name of the buyer', type: 'text' },
  { name: 'birthDate', label: 'Birth date', type: 'date' },
  { name: 'buyerType', label: 'Buyer type', type: 'select', options: 'buyerType' },
  { name: 'householdStaff', label: 'Household staff overseas', type: 'checkbox', onlyFor: 'overseas' },
  { name: 'location', label: 'Place of work', type: 'select', options: 'location' },
  { name: 'declaredMonthlyIncome', label: 'Declared gross monthly income (pesos)', type: 'number' },
  { name: 'savingsMonths', label: 'Months of Pag-IBIG savings', type: 'number' },
];
