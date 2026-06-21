// webhookNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const WebhookNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/webhook');
  const [method, setMethod] = useState(data?.method || 'POST');

  return (
    <BaseNode
      id={id}
      title="Webhook"
      inputs={[{ id: 'trigger' }]}
      outputs={[{ id: 'response' }]}
    >
      <div className="node-field">
        <label>Method:</label>
        <select className="node-select" value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
        </select>
      </div>
      <div className="node-field">
        <label>URL:</label>
        <input 
          className="node-input"
          type="text" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)} 
        />
      </div>
    </BaseNode>
  );
}
