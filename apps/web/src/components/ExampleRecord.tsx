import React from 'react';
import { ProofMark, type ProofLevel } from './ui/index.js';

/**
 * A made-up role that shows what a recruiter sees. It always says that it is an
 * example, and its scores follow the real rules (packages/domain
 * work-history-graph: work email +40, manager reference +30, ratings up to +10).
 */
export const ExampleRecord: React.FC<{
  level: ProofLevel;
  score: string;
  title: string;
  proof: string;
}> = ({ level, score, title, proof }) => (
  <div className="example">
    <div className="example__said">
      <p className="small muted">Example record</p>
      <p className="example__role">Operations manager</p>
      <p>Example Logistics</p>
      <p className="muted">March 2021 to August 2024</p>
    </div>
    <div className="example__proof">
      <p className="example__score">
        <strong>{score}</strong> of 100
      </p>
      <p className="proof__title">
        <ProofMark level={level} />
        <span>{title}</span>
      </p>
      <p>{proof}</p>
    </div>
  </div>
);
