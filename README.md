# machines-agent-langchain-example

Minimal `langchain` starter for Machines agent cards.

## What this gives you

- Prewired Machines MCP endpoint config: `config/mcp.json`
- LangChain example orchestrating Machines disposable-card actions: `src/run-agent.mjs`
- Working disposable-card flow script: `src/create-disposable-card-and-pay.mjs`
- Policy template: `machines.policy.json`

This starter uses Machines APIs directly. Add Crossmint/Privy/Openfort later if needed.

## Use

```bash
npm install
cp .env.example .env
# add MACHINES_USER_API_KEY and OPENAI_API_KEY
npm run flow
npm run agent
```

## Keep it simple

- Use `flow` as your base health check.
- Keep `agent` for orchestration and summarization.
- Keep policy narrow in `machines.policy.json`.

## Live Preview

- Preview: https://skill-deploy-q0xc8sy7f7-codex-agent-deploys.vercel.app

