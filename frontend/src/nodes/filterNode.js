// filterNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'true' }, { id: 'false' }]}
    >
      <div className="node-field">
        <label>Condition:</label>
        <select className="node-select" value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater Than</option>
        </select>
      </div>
      <div className="node-field">
        <label>Value:</label>
        <input 
          className="node-input"
          type="text" 
          value={value} 
          onChange={(e) => setValue(e.target.value)} 
        />
      </div>
    </BaseNode>
  );
}
