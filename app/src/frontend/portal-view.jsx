// What the buyer sees on a request in the customer portal: what to send or confirm. No warning text.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Heading, Inline, Lozenge, Spinner, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const STATE = { done: ['success', 'Received'], todo: ['moved', 'To send'], fix: ['moved', 'To fix'] };

const App = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    invoke('getBuyerView').then(setData);
  }, []);
  if (!data) return <Spinner label="Loading" />;
  return (
    <Stack space="space.150">
      <Heading size="small">{data.status}</Heading>
      {data.items.length === 0 && <Text>A sales agent will contact you about the next step.</Text>}
      {data.items.map((item) => (
        <Inline key={item.label} space="space.100" alignBlock="center">
          <Lozenge appearance={STATE[item.state][0]}>{STATE[item.state][1]}</Lozenge>
          <Text>{item.state === 'done' ? item.label : `${item.label}: ${item.text}`}</Text>
        </Inline>
      ))}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
