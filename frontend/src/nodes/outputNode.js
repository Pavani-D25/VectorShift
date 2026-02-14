import { useState } from "react";
import BaseNode from "../components/nodes/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  return (
    <BaseNode
      id={id}
      title="Output Node"
      inputs={[`${id}-value`]}
      outputs={[]}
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
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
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
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
