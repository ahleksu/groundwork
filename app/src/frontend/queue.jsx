// The Groundwork page in the queues of a service project: what blocks each application.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Heading, SectionMessage, Spinner, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';
import { ApplicationList } from './application-list.jsx';

const App = () => {
  const [result, setResult] = useState(null);
  useEffect(() => {
    invoke('listApplications').then(setResult);
  }, []);
  if (!result) return <Spinner label="Loading the applications" />;
  if (result.error) return <SectionMessage appearance="error"><Text>{result.error}</Text></SectionMessage>;
  const blocked = result.rows.filter((r) => !r.ready).length;
  return (
    <Stack space="space.200">
      <Heading size="medium">Housing loan applications</Heading>
      <Text>{`${result.rows.length} applications. ${blocked} are not ready. "Blocked by" names the rules that fail and the warnings that are open.`}</Text>
      <ApplicationList rows={result.rows} />
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
