// textNode.js

import { useState, useRef, useEffect } from 'react';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      
      const lines = currText.split('\n');
      const maxLineLength = Math.max(...lines.map(line => line.length));
      textareaRef.current.style.width = '100%'; 
    }
  }, [currText]);


  const extractVariables = (text) => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = new Set();
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.add(match[1]);
    }
    return Array.from(matches);
  };

  const variables = extractVariables(currText);
  const inputs = variables.map((variable) => ({
    id: variable,
  }));

  const longestLine = Math.max(...currText.split('\n').map(line => line.length));
  const nodeWidth = Math.max(240, Math.min(600, longestLine * 8 + 60));

  return (
    <div style={{ width: nodeWidth, transition: 'width 0.2s ease' }}>
      <BaseNode
        id={id}
        title="Text"
        inputs={inputs}
        outputs={[{ id: 'output' }]}
      >
        <div className="node-field">
          <label>Text:</label>
          <textarea 
            ref={textareaRef}
            className="node-textarea node-input"
            value={currText} 
            onChange={handleTextChange} 
            style={{ overflow: 'hidden' }}
          />
        </div>
      </BaseNode>
    </div>
  );
}
