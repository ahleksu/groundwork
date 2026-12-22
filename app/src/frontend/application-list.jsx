// The list of applications with the result of each. The setup page and the queue page both show it.
import React from 'react';
import { Button, DynamicTable, EmptyState, Lozenge, Text } from '@forge/react';
import { router } from '@forge/bridge';

const head = {
  cells: ['Request', 'Buyer', 'Buyer type', 'Jira status', 'Result', 'Blocked by'].map((content) => ({ key: content, content })),
};

export const ApplicationList = ({ rows }) => {
  if (rows.length === 0) {
    return <EmptyState header="No application yet" description="Load the sample data, or open a request and select the Groundwork button." />;
  }
  return (
    <DynamicTable
      head={head}
      rowsPerPage={25}
      rows={rows.map((r) => ({
        key: r.issueKey,
        cells: [
          { key: 'key', content: <Button appearance="link" spacing="none" onClick={() => router.open(`/browse/${r.issueKey}`)}>{r.issueKey}</Button> },
          { key: 'name', content: <Text>{r.name}</Text> },
          { key: 'type', content: <Text>{r.buyerType}</Text> },
          { key: 'status', content: <Text>{r.status}</Text> },
          {
            key: 'result',
            content: (
              <>
                <Lozenge appearance={r.preQualified ? 'success' : r.ready ? 'inprogress' : 'moved'}>{r.summary}</Lozenge>
                {r.newDocument && <Lozenge appearance="new">New document</Lozenge>}
              </>
            ),
          },
          { key: 'blockers', content: <Text>{r.blockers}</Text> },
        ],
      }))}
    />
  );
};
