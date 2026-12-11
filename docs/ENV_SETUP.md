# Environment setup

Open the [online workshop on GitHub Pages](https://rx-m.github.io/agentforge/)
to explore the tutorial, concepts, prompt editors, and sample tools in your
browser.

Choose [Ollama](../README.md#ollama-in-the-online-workshop) or
[OpenAI](../README.md#openai-in-the-online-workshop) to make model calls from
the online workshop. For public MCP connections or development, follow the
[optional local setup](../README.md#run-locally).

## Setup checks

| Symptom | What to check |
|---|---|
| `node` or `npm` is unavailable | Install Node.js with npm, open a fresh terminal, and run `node --version` and `npm --version`. |
| `npm ci` fails | Run it from the repository root, check the Node.js version against the README, and confirm you can reach the npm registry. |
| The browser cannot load the app | Keep `npm run dev` running and open the full Local URL printed by Vite, including `/agentforge/`. |
| Agentforge cannot reach Ollama | Keep the Ollama app or `ollama serve` running and confirm `ollama list` succeeds. The default base URL on the Model card is `http://127.0.0.1:11434/v1`. |
| The online workshop cannot reach Ollama | Restart Ollama with `https://rx-m.github.io` in `OLLAMA_ORIGINS`, then follow the [Chrome or Firefox instructions](../README.md#allow-browser-access-to-ollama). Safari is unsupported for this connection. Use the local workshop in Safari. |
| Ollama reports that the model is missing | Run `ollama pull qwen3.5:9b`, confirm that `ollama list` includes the model, and check that the tag on the Model card matches. |
| The model download or load fails | Check available disk space for the download and available RAM or GPU memory for inference. If needed, pull a [smaller Qwen 3.5 tag](https://ollama.com/library/qwen3.5) and enter that tag on the Model card. |
| An API model returns an authentication or model error | Check the provider's base URL, model name, and API key on the Model card. Use HTTPS for a remote API endpoint. |
| The online workshop cannot read an OpenAI response | Check that your workshop key is valid, its project allows the selected model, and its spend limit has room. Some OpenAI error responses omit CORS headers, so the browser may surface an authentication failure as a network error. |
| A public MCP server does not connect | Run the local dev server and check that its Streamable HTTP endpoint is reachable from your machine. |

For a workshop, run these checks on the machines that participants will use.
Complete the model download ahead of time and send a message in Chatbot mode
to verify inference.
