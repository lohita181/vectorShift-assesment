// transformNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const TransformNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || 'json');

  return (
    <BaseNode
      id={id}
      title="Transform"
      inputs={[{ id: 'raw' }]}
      outputs={[{ id: 'formatted' }]}
    >
      <div className="node-field">
        <label>Format:</label>
        <select className="node-select" value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="json">JSON</option>
          <option value="xml">XML</option>
          <option value="csv">CSV</option>
        </select>
      </div>
    </BaseNode>
  );
}
