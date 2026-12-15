export type Agent = {
  id: string;
  name: string;
  line: string;
  tags: string[];
};

export const agents: Agent[] = [
  {
    id: "cite",
    name: "Cite",
    line: "Answers from your documents, or refuses.",
    tags: ["Retrieval", "Citations"],
  },
  {
    id: "index",
    name: "Index",
    line: "Chunks, embeds, and stores vectors locally.",
    tags: ["Qdrant", "Embeddings"],
  },
  {
    id: "quorum",
    name: "Quorum",
    line: "More than one agent reviews the same answer.",
    tags: ["LangGraph", "Review"],
  },
  {
    id: "clerk",
    name: "Clerk",
    line: "Turns a form into a checked action.",
    tags: ["Workflow", "TypeScript"],
  },
  {
    id: "relay",
    name: "Relay",
    line: "Hands a task from one agent to the next.",
    tags: ["Agents", "Handoff"],
  },
  {
    id: "watch",
    name: "Watch",
    line: "Scores answers and catches empty retrieval.",
    tags: ["Eval", "Refusal"],
  },
];
