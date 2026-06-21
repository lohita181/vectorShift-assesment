// mergeNode.js

import { BaseNode } from './baseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      inputs={[
        { id: 'input1', style: { top: '33%' } },
        { id: 'input2', style: { top: '66%' } }
      ]}
      outputs={[{ id: 'merged' }]}
    >
      <div className="node-field">
        <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>Combines inputs into an array.</span>
      </div>
    </BaseNode>
  );
}
