import BaseNode from "./BaseNode";

export const createNode = ({
  title,
  inputs = [],
  outputs = [],
  render
}) => {
  return function GeneratedNode({ id, data }) {
    return (
      <BaseNode
        id={id}
        title={title}
        inputs={inputs.map((i) => `${id}-${i}`)}
        outputs={outputs.map((o) => `${id}-${o}`)}
      >
        {render ? render({ id, data }) : null}
      </BaseNode>
    );
  };
};

