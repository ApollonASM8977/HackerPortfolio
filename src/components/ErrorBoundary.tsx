import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { failed: boolean };

/**
 * Catches a crash while rendering, so the visitor sees a way back instead of a blank page.
 * Only the error itself is logged to the browser console: no visitor data.
 * Spacing uses inline styles: the global `* { margin: 0; padding: 0 }` reset in index.css is outside any
 * cascade layer, so it overrides Tailwind's padding and margin classes (see docs/agent/HANDOFF.md).
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error caught by ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const button = { padding: '10px 16px' };
    return (
      <main role="alert" className="min-h-screen flex items-center justify-center bg-[#070b10]" style={{ padding: 24 }}>
        <div className="hacker-panel w-full max-w-lg mono" style={{ padding: '28px 24px' }}>
          <div><span className="text-[#00ff41]">guest@apollon:~$</span> <span className="text-[#c9d1d9]">./portfolio</span></div>
          <div className="text-[#ff6b6b]" style={{ margin: '4px 0 20px' }}>Segmentation fault (core dumped)</div>
          <h1 className="text-[#00ff41] glow-green text-3xl font-bold" style={{ marginBottom: 8 }}>Something broke</h1>
          <p className="text-[#9aa4b2] text-sm leading-relaxed" style={{ marginBottom: 24 }}>
            This page hit an unexpected error. Reloading usually fixes it.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={button}
              className="min-h-11 rounded-lg border border-[#00ff4166] text-[#00ff41] transition-all
                         hover:bg-[#00ff4114] hover:shadow-[0_0_16px_#00ff4155] focus-visible:outline-2 focus-visible:outline-[#00d4ff]"
            >
              Reload
            </button>
            <a
              href="/"
              style={button}
              className="min-h-11 inline-flex items-center rounded-lg border border-[#1a2332] text-[#c9d1d9] transition-all
                         hover:border-[#2a3d55] focus-visible:outline-2 focus-visible:outline-[#00d4ff]"
            >
              Home page
            </a>
          </div>
        </div>
      </main>
    );
  }
}
