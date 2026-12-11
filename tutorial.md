# Welcome to Agentforge

## Before you start

You should have tried a chatbot such as ChatGPT and seen how changing a prompt
can change the answer. If you're new to this, start with
[OpenAI's beginner guide to prompting ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt).

Try asking a chatbot “Explain paid time off.” Then ask again for a three-bullet
explanation for a new employee. Compare how the audience and format change
the reply.

## Find your way around

The **harness** is the app code that coordinates the model, memory, and tools. The **Concepts** cards control what it does. **Session** shows what happened.

On a narrow screen, Session appears below Concepts. Drag the tutorial heading to move it, or close the panel to work and reopen it to resume.

# Try a tool without a model

1. Open **Embedded Tool**.
2. Enter **EMP002** and select **Look Up Benefits**.
3. Open **Data → Benefits** to see where those results came from.

The app just ran a tool by hand. Later, in **Agent Loop**, the model can request the same tool and the harness can run it on the model's behalf.

# Connect a model

Open **Model** and choose Ollama or OpenAI. The [model setup guide](https://github.com/RX-M/agentforge#connect-a-model-online) has the full instructions.

- **Ollama:** Allow `https://rx-m.github.io` in `OLLAMA_ORIGINS` and use Chrome or Firefox for the online workshop. Pull `qwen3.5:9b`, select it on the Model card, and set reasoning effort to **None**.
- **OpenAI:** Enter a restricted workshop API key with an enforced $5 monthly spend limit.


# Send a message

Start in **Chatbot**. Ask: “What kinds of HR questions can you help me with?”

In **Session**, select **Harness → Model** to see what the app sent and **Model → Harness** to read the reply.

Switch **Mode** to **None** and send the same question again. Compare the requests to see what the chatbot prompt added.

# Try memory

Turn **MEMORY** on and select **CHATBOT** or **AGENT LOOP**. Ask the model to remember a detail, then ask a follow-up question.

Inspect the next model request to see the stored turns sent again. The model does not remember earlier calls by itself.

**NEW SESSION** clears the trace and memory.

# Add grounding

Turn **GROUNDING** on. The card contains an editable benefits policy.

Choose **CHATBOT** or **AGENT LOOP** and ask a question about the policy. Inspect the model request to see where the grounding text was inserted.

Turn grounding off and compare the next request.

# Explore tools

Choose **Agent Loop** and turn on **Embedded Tool**. Ask: “Use Benefits Lookup to show the benefits for EMP002.” Inspect the trace for the tool request and result. The model requests the tool, and the harness runs it and returns the result.

The built-in salary and retirement servers also run in the browser. To add a public MCP server, use the local workshop with `npm run dev`.

The model may choose a direct answer instead of a workflow. If it does, try a more specific question.

# Follow the agent loop

With **AGENT LOOP** selected, inspect the agent, planner, worker, and summarizer prompts in the **MODE** card.

When the agent chooses a workflow, the planner proposes tasks, the worker carries them out, and the summarizer writes the reply. Select the corresponding arrows in the session trace to follow each exchange.

Use **EXPORT SESSION** to copy the trace as JSON.
