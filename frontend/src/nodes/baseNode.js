// baseNode.js

import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children, selected }) => {
  const removeNode = useStore((state) => state.removeNode);

  return (
    <div className={`base-node ${selected ? 'selected' : ''}`}>
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-input-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%`, ...input.style }}
        />
      ))}

      {/* Node Header */}
      <div className="node-header">
        <span>{title}</span>
        <button 
          className="node-delete-btn" 
          onClick={() => removeNode(id)}
          title="Delete Node"
        >
          &times;
        </button>
      </div>

      {/* Node Content */}
      <div className="node-content">
        {children}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-output-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: `${((index + 1) * 100) / (outputs.length + 1)}%`, ...output.style }}
        />
      ))}
    </div>
  );
};
