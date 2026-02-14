import { useState } from "react";
import BaseNode from "../components/nodes/BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(
    data?.inputType || "Text"
  );

  return (
    <BaseNode
      id={id}
      title="Input Node"
      inputs={[]} 
      outputs={[`${id}-value`]}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label style={{ fontSize: "12px" }}>
          Name:
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            style={{
              width: "100%",
              padding: "4px",
              borderRadius: "6px",
              border: "1px solid #2A2F3A",
              background: "#1F2937",
              color: "white"
            }}
          />
        </label>

        <label style={{ fontSize: "12px" }}>
          Type:
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            style={{
              width: "100%",
              padding: "4px",
              borderRadius: "6px",
              border: "1px solid #2A2F3A",
              background: "#1F2937",
              color: "white"
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
