import { createNode } from "../components/nodes/createNode";

// 1️⃣ API Node
export const APINode = createNode({
  title: "API Node",
  inputs: ["input"],
  outputs: ["response"],
  render: () => (
    <div style={{ fontSize: "12px" }}>
      API Request
    </div>
  )
});

// 2️⃣ Delay Node
export const DelayNode = createNode({
  title: "Delay Node",
  inputs: ["input"],
  outputs: ["output"],
  render: () => (
    <div style={{ fontSize: "12px" }}>
      Adds Delay
    </div>
  )
});

// 3️⃣ Condition Node
export const ConditionNode = createNode({
  title: "Condition Node",
  inputs: ["input"],
  outputs: ["true", "false"],
  render: () => (
    <div style={{ fontSize: "12px" }}>
      If / Else Logic
    </div>
  )
});

// 4️⃣ Logger Node
export const LoggerNode = createNode({
  title: "Logger Node",
  inputs: ["input"],
  outputs: ["output"],
  render: () => (
    <div style={{ fontSize: "12px" }}>
      Logs Data
    </div>
  )
});

// 5️⃣ Transform Node
export const TransformNode = createNode({
  title: "Transform Node",
  inputs: ["input"],
  outputs: ["output"],
  render: () => (
    <div style={{ fontSize: "12px" }}>
      Transform Data
    </div>
  )
});
