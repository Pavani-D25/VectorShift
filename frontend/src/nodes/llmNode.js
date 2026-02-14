import BaseNode from "../components/nodes/BaseNode";
import { Handle, Position } from "reactflow";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM Node"
      inputs={[]}
      outputs={[`${id}-response`]}
    >
      {/* Custom Left Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{ top: "30%" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{ top: "70%" }}
      />

      <div style={{ fontSize: "12px" }}>
        This is an LLM Node.
      </div>
    </BaseNode>
  );
};
