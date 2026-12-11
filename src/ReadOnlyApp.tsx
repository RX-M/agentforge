import { useRef, useState } from 'react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { ConceptCard } from './components/ConceptCard';
import { DataTables } from './components/DataTables';
import { TemplateGuide } from './components/TemplateGuide';
import { TutorialPanel } from './components/TutorialPanel';
import { WorkshopHeader } from './components/WorkshopHeader';
import benefitsPolicy from './data/Employee Benefits 2026.md?raw';
import {
  AGENT_PROMPT,
  CHATBOT_PROMPT,
  PLANNER_PROMPT,
  SUMMARIZER_PROMPT,
  WORKER_PROMPT,
} from './services/orchestrator';
import { DEFAULT_EMBEDDED_TOOL_DESCRIPTION } from './services/tools';

const prompts = [
  ['Chatbot', CHATBOT_PROMPT],
  ['Agent', AGENT_PROMPT],
  ['Planner', PLANNER_PROMPT],
  ['Worker', WORKER_PROMPT],
  ['Summarizer', SUMMARIZER_PROMPT],
];

function ReferenceText({ text }: { text: string }) {
  return (
    <pre className="pkd-text-mono mt-2 whitespace-pre-wrap break-words text-xs" style={{ maxHeight: '24rem', overflow: 'auto' }} tabIndex={0}>
      {text}
    </pre>
  );
}

export default function ReadOnlyApp() {
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const tutorialButton = useRef<HTMLButtonElement>(null);

  return (
    <div className="pkd-scan-lines min-h-screen" style={{ backgroundColor: 'var(--pkd-background)' }}>
      <WorkshopHeader subtitle="Read-only workshop" />
      <main className="mx-auto grid max-w-5xl gap-4 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="pkd-text-mono text-sm">Browse the workshop material here. Run the exercises in the local workshop.</p>
          <button
            ref={tutorialButton}
            type="button"
            className="pkd-button pkd-button-secondary text-xs"
            aria-expanded={tutorialOpen}
            aria-controls="tutorial-panel"
            onClick={() => setTutorialOpen((open) => !open)}
          >
            {tutorialOpen ? 'HIDE TUTORIAL' : 'TUTORIAL'}
          </button>
        </div>

        <ConceptCard title="ARCHITECTURE" definition="The harness coordinates the model, memory, grounding, and tools.">
          <div className="mx-auto max-w-xl">
            <ArchitectureDiagram />
          </div>
        </ConceptCard>
        <ConceptCard title="DATA" definition="The sample records returned by the workshop tools." defaultOpen={false}>
          <DataTables />
        </ConceptCard>
        <ConceptCard title="PROMPTS" definition="The default prompts for chatbot and agent loop mode." defaultOpen={false}>
          {prompts.map(([label, text]) => (
            <details key={label} className="mt-3">
              <summary className="pkd-text-mono cursor-pointer text-sm">{label}</summary>
              <ReferenceText text={text} />
            </details>
          ))}
        </ConceptCard>
        <ConceptCard title="GROUNDING" definition="The 2026 benefits policy available to the model." defaultOpen={false}>
          <ReferenceText text={benefitsPolicy} />
        </ConceptCard>
        <ConceptCard title="EMBEDDED TOOL" definition="The benefits lookup tool description supplied to the model." defaultOpen={false}>
          <ReferenceText text={DEFAULT_EMBEDDED_TOOL_DESCRIPTION} />
        </ConceptCard>
        <ConceptCard title="TEMPLATES" definition="Tags that insert context when the harness builds a prompt." defaultOpen={false}>
          <TemplateGuide />
        </ConceptCard>

        <TutorialPanel open={tutorialOpen} onClose={() => {
          setTutorialOpen(false);
          tutorialButton.current?.focus();
        }} />
      </main>
    </div>
  );
}
