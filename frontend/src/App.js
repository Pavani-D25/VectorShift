import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';import {
  APINode,
  DelayNode,
  ConditionNode,
  LoggerNode,
  TransformNode
} from "./nodes/customNodes";

const nodeTypes = {
  api: APINode,
  delay: DelayNode,
  condition: ConditionNode,
  logger: LoggerNode,
  transform: TransformNode,
};

function App() {
  return (
    <div>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
