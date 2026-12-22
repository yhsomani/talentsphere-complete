import React from 'react';
import { RecordChart } from './RecordChart.js';

const NOW = Date.UTC(2026, 11, 1);

/**
 * A made-up career that shows what a recruiter sees. It always says that it is
 * an example, and its scores follow the real rules (packages/domain
 * work-history-graph: work email +40, manager reference +30, ratings up to +10).
 * `score` is the current role's, so that a reader can watch it being proven.
 */
export const ExampleRecord: React.FC<{ score: number }> = ({ score }) => (
  <RecordChart
    label="Roles in the example"
    now={NOW}
    roles={[
      {
        id: 'manager',
        title: 'Operations manager',
        companyName: 'Example Logistics',
        startDate: '2021-03-01',
        isCurrent: true,
        verificationScore: score,
      },
      {
        id: 'lead',
        title: 'Shift lead',
        companyName: 'Sample Freight',
        startDate: '2017-06-01',
        endDate: '2020-11-30',
        verificationScore: 40,
      },
      {
        id: 'assistant',
        title: 'Warehouse assistant',
        companyName: 'Placeholder Parcels',
        startDate: '2015-01-01',
        endDate: '2017-04-30',
        verificationScore: 0,
      },
    ]}
  />
);
