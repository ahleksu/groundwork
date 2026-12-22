// The Groundwork form on the request form in the customer portal. The buyer types the buyer facts here.
// Jira saves them with the request, and the staff panel shows them for a staff member to check.
import React, { useState } from 'react';
import ForgeReconciler, { Heading, Stack, Text } from '@forge/react';
import { view } from '@forge/bridge';
import { BUYER_FIELDS, Field } from './fields.jsx';

const App = () => {
  const [values, setValues] = useState({});
  const change = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // Every field is optional, so this form never blocks a request of another kind.
    view.submit({ fields: Object.entries(next).map(([key, v]) => ({ key, value: v })), isValid: true });
  };
  return (
    <Stack space="space.150">
      <Heading size="small">Housing loan pre-qualification</Heading>
      <Text>Fill this in if you apply for a housing loan. A sales agent checks these facts with you. Leave it empty for any other request.</Text>
      {BUYER_FIELDS.filter((f) => !f.onlyFor || values.buyerType === f.onlyFor).map((f) => (
        <Field key={f.name} field={f} idPrefix="buyer" value={values[f.name]} onChange={(v) => change(f.name, v)} />
      ))}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
