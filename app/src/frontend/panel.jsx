// The Groundwork panel on a request. Staff type values here and see the rule results and the warnings.
import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Box, Button, DynamicTable, Heading, Inline, Link, LoadingButton, Lozenge, Modal, ModalBody, ModalFooter, ModalHeader,
  ModalTitle, ModalTransition, SectionMessage, Spinner, Stack, Tab, TabList, TabPanel, Tabs, Text, TextArea, User,
} from '@forge/react';
import { invoke } from '@forge/bridge';
import { DOCUMENTS, REQUIRED_DOCUMENTS, SOURCES } from '../core/rules-data.js';
import { BUYER_FIELDS, Field } from './fields.jsx';

const STATUS = {
  pass: ['success', 'Pass'],
  fail: ['removed', 'Fail'],
  exempt: ['default', 'Exempt'],
  incomplete: ['moved', 'Needs values'],
};

const SECTION_FIELDS = {
  buyer: [...BUYER_FIELDS, { name: 'lumpSumPaid', label: 'A lump sum covers the savings shortfall', type: 'checkbox' }],
  unit: [
    { name: 'unitType', label: 'Unit type', type: 'select', options: 'unitType' },
    { name: 'floorArea', label: 'Floor area (sq m)', type: 'number' },
    { name: 'price', label: 'Price (pesos)', type: 'number' },
    { name: 'loanAmount', label: 'Loan amount (pesos)', type: 'number' },
    { name: 'termYears', label: 'Loan term (years)', type: 'number' },
  ],
  reservation: [{ name: 'paymentReferenceId', label: 'Payment reference ID of the reservation fee', type: 'text' }],
};
const idFields = [
  { name: 'name', label: 'Name on the ID', type: 'text' },
  { name: 'birthDate', label: 'Birth date on the ID', type: 'date' },
  { name: 'idType', label: 'ID type', type: 'select', options: 'idType' },
  { name: 'idNumber', label: 'ID number', type: 'text' },
];
const DOCUMENT_FIELDS = {
  governmentId: idFields,
  secondId: idFields,
  proofOfIncome: [
    { name: 'kind', label: 'Document', type: 'select', options: 'incomeKind' },
    { name: 'employer', label: 'Employer', type: 'text' },
    { name: 'grossMonthlyIncome', label: 'Gross monthly income on the document (pesos)', type: 'number' },
    { name: 'documentDate', label: 'Document date', type: 'date' },
  ],
  itr1701: [
    { name: 'annualIncome', label: 'Annual income on the return (pesos)', type: 'number' },
    { name: 'taxYear', label: 'Tax year', type: 'number' },
  ],
  businessPermit: [
    { name: 'businessName', label: 'Business name', type: 'text' },
    { name: 'date', label: 'Date of the permit', type: 'date' },
  ],
  overseasProof: [
    { name: 'kind', label: 'Document', type: 'select', options: 'overseasKind' },
    { name: 'employer', label: 'Employer', type: 'text' },
    { name: 'grossMonthlyIncome', label: 'Gross monthly income on the document (pesos)', type: 'number' },
    { name: 'documentDate', label: 'Document date', type: 'date' },
    { name: 'employerIdCopyAttached', label: 'A copy of the employer ID or passport is attached', type: 'checkbox' },
  ],
};

const when = (at) => (at ? String(at).slice(0, 16).replace('T', ' ') : '');

// One group of values with its own Save button.
const Section = ({ title, section, fields, stored, onSaved, note }) => {
  const [values, setValues] = useState(stored || {});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => setValues(stored || {}), [stored]);
  const shown = fields.filter((f) => !f.onlyFor || values.buyerType === f.onlyFor);
  const save = async () => {
    setBusy(true);
    const result = await invoke('saveSection', { section, values });
    setBusy(false);
    if (result.error) setError(result.error);
    else {
      setError(null);
      onSaved(result);
    }
  };
  return (
    <Box padding="space.150" backgroundColor="color.background.neutral.subtle">
      <Stack space="space.150">
        <Heading size="small">{title}</Heading>
        {note && <Text>{note}</Text>}
        {shown.map((f) => (
          <Field key={f.name} field={f} idPrefix={section} value={values[f.name]} onChange={(v) => setValues((old) => ({ ...old, [f.name]: v }))} />
        ))}
        {error && <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>}
        <Inline space="space.150" alignBlock="center">
          <LoadingButton appearance="primary" isLoading={busy} onClick={save}>Save</LoadingButton>
          {stored && stored.by && (
            <Inline space="space.050" alignBlock="center">
              <Text>Typed by</Text>
              <User accountId={stored.by} />
              <Text>{when(stored.at)}</Text>
            </Inline>
          )}
        </Inline>
      </Stack>
    </Box>
  );
};

const Source = ({ id }) => {
  const s = SOURCES[id];
  return s.url ? <Link href={s.url} openNewTab>{`${s.name}, ${s.date}`}</Link> : <Text>{`${s.name}, ${s.date}`}</Text>;
};

const Results = ({ data, onChanged }) => {
  const { evaluation, record } = data;
  const [clearing, setClearing] = useState(null); // the warning in the "Clear with a reason" window
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const run = async (name, payload) => {
    setBusy(true);
    const result = await invoke(name, payload);
    setBusy(false);
    if (result.error) return setError(result.error);
    setError(null);
    setClearing(null);
    setReason('');
    onChanged(result);
  };

  const rows = evaluation.rules.map((r) => ({
    key: r.id,
    cells: [
      { key: 'rule', content: <Text>{`${r.id} ${r.title}`}</Text> },
      { key: 'status', content: <Lozenge appearance={STATUS[r.status][0]}>{STATUS[r.status][1]}</Lozenge> },
      { key: 'math', content: <Text>{r.math}</Text> },
      { key: 'source', content: <Source id={r.source} /> },
    ],
  }));

  return (
    <Stack space="space.200">
      <Heading size="small">Rules</Heading>
      <DynamicTable
        head={{ cells: [{ key: 'rule', content: 'Rule' }, { key: 'status', content: 'Result' }, { key: 'math', content: 'Arithmetic' }, { key: 'source', content: 'Source' }] }}
        rows={rows}
      />
      <Heading size="small">Warnings</Heading>
      {evaluation.warnings.length === 0 && <Text>No warning. Every compared value agrees.</Text>}
      {evaluation.warnings.map((w) =>
        w.state === 'open' ? (
          <SectionMessage key={w.key} appearance="warning" title={`${w.id} ${w.title}`}>
            <Stack space="space.100">
              <Text>{w.detail}</Text>
              <Text>A warning is a reason to look. It is not a finding.</Text>
              <Inline><Button onClick={() => { setReason(''); setClearing(w); }}>Clear with a reason</Button></Inline>
            </Stack>
          </SectionMessage>
        ) : (
          <SectionMessage key={w.key} appearance="success" title={`${w.id} ${w.title} · cleared`}>
            <Stack space="space.050">
              <Text>{w.detail}</Text>
              <Text>{`Reason: ${w.cleared.reason}`}</Text>
              <Inline space="space.100" alignBlock="center">
                <User accountId={w.cleared.by} />
                <Text>{`cleared it on ${when(w.cleared.at)}`}</Text>
              </Inline>
            </Stack>
          </SectionMessage>
        )
      )}
      {error && !clearing && <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>}
      <Inline space="space.150" alignBlock="center">
        <LoadingButton
          appearance="primary"
          isLoading={busy && !clearing}
          isDisabled={!evaluation.ready || evaluation.preQualified}
          onClick={() => run('markPreQualified', {})}
        >
          Mark pre-qualified
        </LoadingButton>
        {!evaluation.ready && <Text>Every rule must pass and every warning must be cleared first.</Text>}
        {evaluation.preQualified && (
          <Inline space="space.050" alignBlock="center">
            <Text>Marked by</Text>
            <User accountId={record.result.by} />
            <Text>{when(record.result.at)}</Text>
          </Inline>
        )}
      </Inline>
      <ModalTransition>
        {clearing && (
          <Modal onClose={() => setClearing(null)}>
            <ModalHeader><ModalTitle>{`Clear ${clearing.id} ${clearing.title}`}</ModalTitle></ModalHeader>
            <ModalBody>
              <Stack space="space.150">
                <Text>{clearing.detail}</Text>
                <Text>Type what you checked. Your name, the time, and this reason stay on the application.</Text>
                {/* Not a controlled value: UI Kit writes it back late, and fast typing loses letters. */}
                <TextArea placeholder="For example: The buyer sent a corrected form." onChange={(e) => setReason(e.target.value)} />
                {error && <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>}
              </Stack>
            </ModalBody>
            <ModalFooter>
              <Button appearance="subtle" onClick={() => setClearing(null)}>Cancel</Button>
              <LoadingButton appearance="primary" isLoading={busy} onClick={() => run('clearWarning', { warningKey: clearing.key, reason })}>
                Clear warning
              </LoadingButton>
            </ModalFooter>
          </Modal>
        )}
      </ModalTransition>
    </Stack>
  );
};

const Values = ({ data, onChanged }) => {
  const { record } = data;
  const required = REQUIRED_DOCUMENTS[record.buyer.buyerType] || [];
  return (
    <Stack space="space.200">
      <Text>Type each value as it is written on the paper. The app compares the values. It reads no file.</Text>
      <Section
        title="Buyer facts"
        section="buyer"
        fields={SECTION_FIELDS.buyer}
        stored={record.buyer}
        onSaved={onChanged}
        note={record.buyer.source === 'portal' ? 'The buyer typed these in the portal. Check them, then save.' : null}
      />
      <Section title="Unit and loan" section="unit" fields={SECTION_FIELDS.unit} stored={record.unit} onSaved={onChanged} />
      <Section title="Reservation" section="reservation" fields={SECTION_FIELDS.reservation} stored={record.reservation} onSaved={onChanged} />
      {required.length === 0 && <Text>Save the buyer type to see the documents that this buyer needs.</Text>}
      {[...required, ...(required.length ? ['secondId'] : [])].map((key) => (
        <Section
          key={key}
          title={key === 'secondId' ? 'Second ID (optional)' : DOCUMENTS[key].label}
          section={`documents.${key}`}
          fields={DOCUMENT_FIELDS[key]}
          stored={record.documents[key]}
          onSaved={onChanged}
        />
      ))}
    </Stack>
  );
};

const App = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    invoke('getApplication').then((result) => (result.error ? setError(result.error) : setData(result)));
  }, []);

  if (error) return <SectionMessage appearance="error"><Text>{error}</Text></SectionMessage>;
  if (!data) return <Spinner label="Loading the application" />;
  const { evaluation, record } = data;
  const appearance = evaluation.preQualified ? 'success' : evaluation.ready ? 'inprogress' : 'moved';

  return (
    <Stack space="space.200">
      <Inline space="space.150" alignBlock="center">
        <Lozenge appearance={appearance} isBold>{evaluation.summary}</Lozenge>
        {record.newDocument && <Lozenge appearance="new">New document to check</Lozenge>}
        <Text>Fixed rules give this result. A checker decides.</Text>
      </Inline>
      <Tabs id="groundwork-tabs">
        <TabList>
          <Tab>Result</Tab>
          <Tab>Typed values</Tab>
        </TabList>
        <TabPanel>
          <Box paddingBlockStart="space.200"><Results data={data} onChanged={setData} /></Box>
        </TabPanel>
        <TabPanel>
          <Box paddingBlockStart="space.200"><Values data={data} onChanged={setData} /></Box>
        </TabPanel>
      </Tabs>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
