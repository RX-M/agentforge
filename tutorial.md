# Welcome to Agentforge

This tutorial shows how the harness sends messages to a model and how it can add memory, grounding, and tools.

Start with the [online workshop](https://rx-m.github.io/agentforge/) to explore the concepts, sample HR data, and prompt editors. Use the local workshop started with `npm run dev` for exercises that connect to public MCP servers.

The **Concepts** cards on the left control the system. The **Session** on the right shows what happened. Drag the tutorial heading to move the panel. You can close it and reopen it without losing your place.

# Connect a model

Open the **MODEL** card and choose Ollama or an OpenAI-format provider.

To use Ollama from GitHub Pages, allow `https://rx-m.github.io` in `OLLAMA_ORIGINS` and use Chrome or Firefox. Pull `qwen3.5:9b`, select it on the Model card, and set reasoning effort to **none**. For OpenAI, use a restricted workshop key with an enforced $5 monthly spend limit.


# Send a message

In the **MODE** card, choose **NONE**. This sends your message as typed, without adding a prompt.

Type a question in the session composer and press **SEND**. Select an arrow in the trace to inspect the request or reply.

Try changing the mode to **CHATBOT** and sending another question. Compare the model request with the first one.

# Try memory

Turn **MEMORY** on and select **CHATBOT** or **AGENT LOOP**. Ask the model to remember a detail, then ask a follow-up question.

Inspect the next model request to see the stored turns sent again. The model does not remember earlier calls by itself.

**NEW SESSION** clears the trace and memory.

# Add grounding

Turn **GROUNDING** on. The card contains an editable benefits policy.

Choose **CHATBOT** or **AGENT LOOP** and ask a question about the policy. Inspect the model request to see where the grounding text was inserted.

Turn grounding off and compare the next request.

# Explore tools

Choose **AGENT LOOP** and turn on **EMBEDDED TOOL** or **MCP**. The embedded `benefits_lookup` tool runs in the page; the salary and retirement MCP servers also run in the page.

Ask a question that needs one of the selected tools. The model can ask for a tool; the harness runs it and returns the result. Inspect the trace to see the tool request and result.

The model may choose a direct answer instead of a workflow. If it does, try a more specific question.

# Follow the agent loop

With **AGENT LOOP** selected, inspect the agent, planner, worker, and summarizer prompts in the **MODE** card.

When the agent chooses a workflow, the planner proposes tasks, the worker carries them out, and the summarizer writes the reply. Select the corresponding arrows in the session trace to follow each exchange.

Use **EXPORT SESSION** to copy the trace as JSON.
