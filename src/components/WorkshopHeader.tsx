export function WorkshopHeader({ subtitle = "Concepts" }: { subtitle?: string }) {
  return (
    <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--pkd-border-color)' }}>
      <div style={{ width: '100%', minHeight: '80px', padding: '14px 1.5rem', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <a href="https://rx-m.com/" style={{ display: 'block', flex: '0 0 auto', lineHeight: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}rx-m-cnaitc-lockup.webp`}
            alt="RX-M, cloud native and AI training and consulting"
            style={{ height: '52px', width: 'auto', display: 'block' }}
          />
        </a>
        <div className="min-w-0" style={{ textAlign: 'right' }}>
          <h1 className="pkd-heading pkd-heading-2 pkd-text-primary truncate">
            AI AGENTS
          </h1>
          <p className="pkd-text-mono mt-1 text-xs" style={{ color: 'var(--pkd-foreground-muted)' }}>
            {subtitle}
          </p>
        </div>
      </div>
    </header>
  );
}
