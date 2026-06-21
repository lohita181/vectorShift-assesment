// databaseNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const DatabaseNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'select');
  const [table, setTable] = useState(data?.table || 'users');

  return (
    <BaseNode
      id={id}
      title="Database"
      inputs={[{ id: 'query' }]}
      outputs={[{ id: 'result' }]}
    >
      <div className="node-field">
        <label>Operation:</label>
        <select className="node-select" value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="select">SELECT</option>
          <option value="insert">INSERT</option>
          <option value="update">UPDATE</option>
        </select>
      </div>
      <div className="node-field">
        <label>Table:</label>
        <input 
          className="node-input"
          type="text" 
          value={table} 
          onChange={(e) => setTable(e.target.value)} 
        />
      </div>
    </BaseNode>
  );
}
