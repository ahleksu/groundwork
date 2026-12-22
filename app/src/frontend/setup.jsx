// The Groundwork page in the Apps menu: load the sample data and see every application.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Box, Heading, Inline, Label, LoadingButton, ProgressBar, SectionMessage, Select, Spinner, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';
import { ApplicationList } from './application-list.jsx';

const option = (x) => ({ value: x.id, label: x.name });
// A request type that needs only a summary and a description works for the sample requests.
const bestType = (types) => types.find((t) => /general|help|question|support|other/i.test(t.name)) || types[0];

const App = () => {
  const [setup, setSetup] = useState(null);
  const [rows, setRows] = useState(null);
  const [desk, setDesk] = useState(null);
  const [type, setType] = useState(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState(null);

  const refresh = () => invoke('listApplications').then((r) => (r.error ? setError(r.error) : setRows(r.rows)));
  useEffect(() => {
    invoke('listServiceDesks').then((r) => {
      if (r.error) return setError(r.error);
      setSetup(r);
      if (r.desks.length) {
        setDesk(r.desks[0]);
        setType(bestType(r.desks[0].requestTypes));
      }
    });
    refresh();
  }, []);

  const load = async () => {
    setError(null);
    // One call for each buyer keeps each call short and shows the progress.
    for (let index = 0; index < setup.sampleCount; index++) {
      setProgress(index / setup.sampleCount);
      const result = await invoke('loadSample', { index, serviceDeskId: desk.id, requestTypeId: type.id });
      if (result.error) {
        setError(result.error);
        break;
      }
    }
    setProgress(null);
    await refresh();
  };

  if (!setup && !error) return <Spinner label="Loading" />;
  return (
    <Stack space="space.300">
      <Stack space="space.100">
        <Text>Pre-qualifies buyers for a Pag-IBIG Fund Affordable Housing Program loan. Fixed rules decide. Staff type the document values. A checker clears each warning.</Text>
      </Stack>
      {error && <SectionMessage appearance="error" title="Something went wrong"><Text>{error}</Text></SectionMessage>}
      {setup && setup.desks.length === 0 && (
        <SectionMessage appearance="warning" title="No service project">
          <Text>Create a Jira Service Management project from any template, then open this page again.</Text>
        </SectionMessage>
      )}
      {setup && desk && (
        <Box padding="space.200" backgroundColor="color.background.neutral.subtle">
          <Stack space="space.150">
            <Heading size="small">Sample data</Heading>
            <Text>{`Creates ${setup.sampleCount} requests with invented buyers. Each rule fails for one buyer, and each warning opens for at least one buyer. A second load creates nothing.`}</Text>
            <Inline space="space.200">
              <Stack space="space.050">
                <Label labelFor="desk">Service project</Label>
                <Select
                  inputId="desk"
                  options={setup.desks.map(option)}
                  value={option(desk)}
                  onChange={(o) => {
                    const next = setup.desks.find((d) => d.id === o.value);
                    setDesk(next);
                    setType(bestType(next.requestTypes));
                  }}
                />
              </Stack>
              <Stack space="space.050">
                <Label labelFor="type">Request type</Label>
                <Select inputId="type" options={desk.requestTypes.map(option)} value={type ? option(type) : null} onChange={(o) => setType(desk.requestTypes.find((t) => t.id === o.value))} />
              </Stack>
            </Inline>
            <Inline>
              <LoadingButton appearance="primary" isLoading={progress !== null} isDisabled={!type} onClick={load}>Load sample data</LoadingButton>
            </Inline>
            {progress !== null && <ProgressBar value={progress} ariaLabel="Loading the sample buyers" />}
          </Stack>
        </Box>
      )}
      <Stack space="space.100">
        <Heading size="medium">Applications</Heading>
        <Text>Open a request, then select the Groundwork button under its title to see the rules and the warnings.</Text>
        {rows ? <ApplicationList rows={rows} /> : <Spinner label="Loading the applications" />}
      </Stack>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
