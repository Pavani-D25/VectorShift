import { Handle, Position } from "reactflow";

const BaseNode = ({
  id,
  title,
  children,
  inputs = [],
  outputs = []
}) => {
  return (
    <div
      style={{
        width: 220,
        minHeight: 100,
        background: "#111827",
        color: "white",
        borderRadius: "12px",
        padding: "12px",
        border: "1px solid #2A2F3A",
        boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
      }}
    >
      <div style={{ marginBottom: "8px", fontWeight: 600 }}>
        {title}
      </div>

      <div>{children}</div>

      {inputs.map((inputId, index) => (
        <Handle
          key={index}
          type="target"
          position={Position.Left}
          id={inputId}
        />
      ))}

      {outputs.map((outputId, index) => (
        <Handle
          key={index}
          type="source"
          position={Position.Right}
          id={outputId}
        />
      ))}
    </div>
  );
};

export default BaseNode;
