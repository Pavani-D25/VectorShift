import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = () => {
    console.log("Nodes:", nodes);
    console.log("Edges:", edges);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
