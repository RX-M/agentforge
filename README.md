![Agentforge banner](public/banner.jpeg)

# Agentforge

**[Open Agentforge online](https://rx-m.github.io/agentforge/)**

Agentforge is a hands-on playground for learning how AI agents work. Start in
your browser with the **Tutorial**, then explore the architecture, sample HR
data, prompt editors, and in-page salary and retirement tools. The online
workshop requires only a browser, and your session stays in the page.

Connect a model from the online workshop using [Ollama on your computer](#ollama-in-the-online-workshop)
or [your own OpenAI API key](#openai-in-the-online-workshop). Use the
[optional local setup](#run-locally) for development or public MCP
connections, including the full [demo walkthrough](demo.md).

## What you can explore

What happens when an assistant needs more than a single answer? Agentforge lets
you experiment with the pieces that make an agent useful:

- **Models:** Connect to Ollama on your computer or OpenAI with your own API key.
- **Memory:** Give the assistant context from earlier messages in your session.
- **Grounding:** Give it a document to refer to, starting with an HR benefits policy.
- **Tools:** Explore the sample benefits, salary, and retirement tools. The
  local workshop can also connect to public Model Context Protocol (MCP) servers.
- **Prompts:** Change the instructions for the chatbot and each part of the agent.

Compare **Chatbot** and **Agent Loop** to see how each mode builds its prompts.
With a model connected, the session trace shows the exchanges.

## Find your way around

The **Concepts** column contains the controls you can experiment with:

| Card | What it controls |
|---|---|
| Architecture | A diagram of how the agent works. |
| Data | The sample benefits, salary, and retirement information. |
| Model | Ollama or OpenAI, model name, base URL, temperature, and reasoning effort. |
| Mode | None, Chatbot, or Agent Loop. |
| Memory | Conversation history. On by default. |
| Grounding | The policy document. Off by default. |
| Embedded tool | Benefits lookup. Off by default; you can also try it manually. |
| MCP | In-page salary and retirement tools, plus public servers. Off by default. |
| Templates | Placeholders you can use in prompts. |

The **Session** column is where you send messages and inspect the trace. Select
a step to see the details of an exchange. **NEW SESSION** clears the trace and
memory and reconnects to selected MCP servers. **EXPORT SESSION** copies the
trace as JSON.

A **TUTORIAL** button opens a floating panel. Drag its heading, or focus it and
use the arrow keys, to move it. Its content comes from [tutorial.md](tutorial.md):
each top-level `#` heading starts a step, and lower-level headings remain in
that step. Closing the panel keeps your place until the page is reloaded. The
tutorial is included in the static build; edit the Markdown and rebuild to change it.

## Customize prompts

You can edit the instructions for the chatbot, agent, planner, worker, and
summarizer. Placeholders let you include things like the current message,
conversation history, and available tools. Open **Templates** in the app to
explore them, or expand the reference below for more detail.

<details>
<summary>Prompt placeholders and workflow details</summary>

Prompts use editable JSON roles. A section such as `{{#mcp}}` … `{{/mcp}}`
wraps a whole role; the role is omitted when that tag is empty.

| Tag | Inserts |
|---|---|
| `{{user}}` | The message just sent. |
| `{{memory}}` | Stored turns, oldest first. The memory role content stays exactly `{{memory}}`. |
| `{{grounding}}` | The policy document, when grounding is on. |
| `{{tool}}` | The embedded tool as JSON, when that switch is on. |
| `{{mcp}}` | The session-start catalog: name, description, and parameters, keyed by server name, with the transport. |
| `{{mcp-helper}}` | The helper note typed on each selected server, keyed by the same server name. Blank notes are left out. |
| `{{task}}` | The current planner step: `{ "instruction", "tools" }`. |
| `{{task-history}}` | Finished steps in this workflow, including each result. |
| `{{retry}}` | Why the previous steps were not accepted. |
| `{{last-pass}}` | Present on the summarizer’s last pass. |
| `{{plan}}` | The plan text. |

`{{#tools}}` on the worker is not a message. It builds the tools array for that call.

The helper is local. It does not change the catalog the server returned. `{{mcp}}` and `{{mcp-helper}}` share the server’s NAME, so a note under `retirement-buddy` lines up with the `retirement-buddy` entry in the catalog.

In Agent Loop mode, the agent answers directly or chooses a workflow. The
planner lists tasks and their permitted tools, the worker carries them out, and
the summarizer writes a reply or asks for another pass. The app fills the
placeholders in the prompts.

</details>

## Sample data and tools

Agentforge includes sample employee data and tools for exploring HR questions.
The salary and retirement MCP servers run in the page. You can also add a
public MCP server over Streamable HTTP when running the dev server.

<details>
<summary>Sample tools and MCP details</summary>

At session start, and when MCP is turned on or a server is added or removed,
the app sends `initialize`, then `tools/list`, to each selected server.

| Server | Where it runs | Tools |
|---|---|---|
| salary | In the page | `employee_lookup` returns only an employee id. `salary_lookup` returns base pay, bonus percent, and band. |
| retirement | In the page | `retirement_lookup` returns current age, plan, contribution, match, and vested balance. |
| A public server | Streamable HTTP through the dev server | Whatever that server lists. |

Employees are EMP001–EMP004: Alice Johnson, Bob Smith, Carol Davis, David Wilson. Bob is EMP002, age 34, base pay 98000, bonus 8%, band L3, 401(k) contribution 4%, vested balance 31000.

The embedded tool reads a separate benefits table: health, dental, vision, retirement match, PTO, and wellness stipend.

Stdio is named and not used. The browser cannot start a process.

</details>

<details>
<summary>Where the code lives</summary>

| File | What it holds |
|---|---|
| [`src/App.tsx`](src/App.tsx) | The screen and the session. |
| [`src/services/orchestrator.ts`](src/services/orchestrator.ts) | The prompts and the agent loop. |
| [`src/services/templates.ts`](src/services/templates.ts) | The tags. |
| [`src/services/promptStructure.ts`](src/services/promptStructure.ts) | Compiling roles, and the worker tools array. |
| [`src/services/memory.ts`](src/services/memory.ts) | The stored turns. |
| [`src/services/mcp.ts`](src/services/mcp.ts) | Discovery, the in-page transport, and the public proxy. |
| [`src/services/hrServers.ts`](src/services/hrServers.ts) | The salary and retirement tables and tools. |
| [`src/services/tools.ts`](src/services/tools.ts) | `benefits_lookup`. |

</details>

---

## Connect a model online

### Ollama in the online workshop

**Use Chrome or Firefox. Safari is unsupported for connecting the online
workshop to local Ollama.** To use Ollama in Safari, run the local workshop
with `npm run dev` and open the Local URL printed by Vite.

1. [Install Ollama](https://ollama.com/download) on the computer running the
   browser. If Ollama is already running, quit the desktop app or stop the
   server before running the launcher.
2. From the repository root on macOS or Linux, run the launcher and paste
   `https://rx-m.github.io/agentforge/` when prompted. The launcher extracts
   the origin `https://rx-m.github.io` (without `/agentforge/`) for
   `OLLAMA_ORIGINS` and starts Ollama on `127.0.0.1:11434`. Keep that terminal open.

   ```sh
   ./deploy/ollama-up.sh
   ```

   To configure the macOS desktop app directly, run
   `launchctl setenv OLLAMA_ORIGINS https://rx-m.github.io`
   and quit and reopen Ollama. On Windows, set the `OLLAMA_ORIGINS` user
   environment variable and restart the app. For a Linux systemd installation,
   set `OLLAMA_ORIGINS` in the Ollama service environment and restart the service.
   Ollama can stay bound to loopback. [Ollama server configuration](https://docs.ollama.com/faq#how-do-i-configure-ollama-server)
3. In a separate terminal, run `ollama pull qwen3.5:9b`. On the online workshop’s
   **Model** card, choose **Ollama**, enter `qwen3.5:9b` and
   `http://127.0.0.1:11434/v1`, and set reasoning to **none**.
4. Select **Chatbot** and send a message. If the browser blocks access or
   displays a permission prompt, follow the instructions below.

#### Allow browser access to Ollama

- **Chrome:** Click **Allow** if Chrome asks whether the workshop can connect
  to apps on your device or network. To change a previous choice, click the
  site controls icon to the left of the workshop URL, open **Site settings**,
  and set **Local network access** (or **Loopback network access**, if listed
  separately) to **Allow**. Reload the workshop and resend the message.
  [Chrome site permissions](https://support.google.com/chrome/answer/114662)
- **Firefox:** Choose **Allow** when Firefox asks whether the workshop can
  connect to **Device apps and services**. To change a previous choice, go to
  **Settings → Privacy & Security → Permissions → Device apps and services →
  Settings**, find the workshop site, and select **Allow**. Then reload and
  resend. Firefox enables these prompts by default for desktop users starting
  with Firefox 153. [Firefox device and network permissions](https://support.mozilla.org/en-US/kb/control-personal-device-local-network-permissions-firefox)

If a request still fails, open `http://127.0.0.1:11434/api/version` in a
separate tab on the same computer. A JSON version response confirms that
Ollama is running. Then check that `OLLAMA_ORIGINS` matches the HTTPS origin
shown in the workshop's address bar.

### OpenAI in the online workshop

1. Create a dedicated OpenAI API project for the workshop. Create a restricted
   project key with permission to call Chat Completions.
2. Set a **$5 monthly hard spend limit** on the key if available. You can also
   set the dedicated project's monthly spend limit to $5 and turn on **Enforce
   a hard limit**. Spend alerts only send notifications, and enforcement can
   lag, so usage may slightly exceed the configured amount.
   [OpenAI project and key limits](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
3. In the online workshop, open the **Model** card, select **OpenAI**, and
   enter the workshop key. Use the default model or another Chat Completions
   model allowed by your project. Select **Chatbot** mode and send a message.
4. Clear the key field or reload when you are done, then revoke the workshop
   key in your OpenAI project's API Keys settings.

The online workshop holds the key in memory and sends it directly to
`https://api.openai.com` in the authorization header. Usage is billed to your
OpenAI project. Page JavaScript can access the key while it is in memory.
OpenAI recommends keeping standard API keys server-side.
[OpenAI API key safety guidance](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

---

## Run locally

Use this optional setup for model inference, public MCP connections, and
development.

### Prerequisites

- [Node.js and npm](https://nodejs.org/en/download). The version must satisfy
  [Vite's Node.js requirement](https://vite.dev/guide/): Node.js 20.19 or later
  in the 20.x line, or Node.js 22.12 or later. The Node.js installer includes npm.
- Git to clone the repository, a web browser, and internet access to download
  the repository and npm dependencies.
- For local inference, install [Ollama](https://ollama.com/download) and allow
  about 8 GB of free disk space for the
  [Qwen 3.5 9B model download](https://ollama.com/library/qwen3.5:9b).
  You also need enough available RAM or GPU memory to run the model.
- For API inference, use a reachable OpenAI-compatible endpoint, a model name,
  and an API key if your provider requires one. You can skip the Ollama setup.

### Start the app

Run these commands in a terminal:

```bash
node --version
npm --version
git --version
git clone https://github.com/RX-M/agentforge.git
cd agentforge
npm ci
npm run dev
```

Open the Local URL printed by Vite, usually `http://localhost:3000/agentforge/`.
Vite can choose another port if 3000 is busy. Keep this terminal open.
The dev server includes the model and public MCP proxies. All model settings
are on the Model card, so you can start with the checked-out files as they are.

### Choose a model

**Local model:** Open the Ollama desktop app or run `ollama serve` in a separate
terminal if the Ollama server is stopped. With the server running, use another
terminal to pull and verify the default model:

```bash
ollama pull qwen3.5:9b
ollama list
```

Confirm that `qwen3.5:9b` appears in the list. On the Model card, select
**Ollama**, use model `qwen3.5:9b` and base URL
`http://127.0.0.1:11434/v1`, and set reasoning effort to **none**.
Low, medium, and high enable thinking, which can make a call take a long time.

**API model:** Select OpenAI on the model card and enter your model name, base
URL, and API key if your provider requires one. The OpenAI API has been tested.
You can also edit the model name and Ollama URL when using a local model. The
API key is masked and is not copied into the trace.

Select **Chatbot** mode and send a message to verify that the model responds.
See the [environment setup guide](docs/ENV_SETUP.md) if a setup check fails.

---

## Deploy


### GitHub Pages

The RX-M repository publishes to [rx-m.github.io/agentforge](https://rx-m.github.io/agentforge/).
In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
The **Deploy to GitHub Pages** workflow runs `npm run build:pages` and publishes `dist` on pushes
to `main`. To deploy the current branch tip again, run the workflow from the
**Actions** tab and select `main`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

---

## License
[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). See [LICENSE](LICENSE).

## Contributing

We welcome contributions and pull requests! See [CONTRIBUTING.md](CONTRIBUTING.md)
and [DCO.md](DCO.md) before submitting changes.

---

<img src="public/rx-m-cnaitc-lockup.webp" alt="RX-M and Cloud Native AI Training Center" width="300">
