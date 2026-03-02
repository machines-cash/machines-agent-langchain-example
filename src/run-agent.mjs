import { ChatOpenAI } from "@langchain/openai";
import { MachinesClient } from "./machines-client.mjs";

const openaiKey = process.env.OPENAI_API_KEY;
if (!openaiKey) {
  throw new Error("OPENAI_API_KEY is required for langchain summary");
}

const machines = new MachinesClient();
const llm = new ChatOpenAI({
  apiKey: openaiKey,
  model: process.env.OPENAI_MODEL || "gpt-5-mini",
});

const proposal = await machines.createDisposableProposal({ amountCents: 2500 });
const proposalId = proposal?.disposable?.proposalId || proposal?.data?.disposable?.proposalId;
if (!proposalId) {
  throw new Error("proposalId missing in response");
}

const execution = await machines.executeDisposable({ proposalId });
const summaryInput = {
  proposal: proposal?.disposable || proposal?.data?.disposable || null,
  execution: execution?.disposable || execution?.data?.disposable || null,
  card: execution?.card || execution?.data?.card || null,
};

const completion = await llm.invoke(
  `Summarize this Machines disposable-card result in 3 short bullets for an operator:\n${JSON.stringify(summaryInput, null, 2)}`,
);

console.log(typeof completion.content === "string" ? completion.content : JSON.stringify(completion.content, null, 2));
