import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

const STORAGE_KEY = 'izzul_fata_portfolio_2026_v12';

export class PortfolioErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: ''
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error.'
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PortfolioErrorBoundary caught error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main
        style={{
          minHeight: '100dvh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px',
          backgroundColor: '#07080B',
          color: '#F3F0EA',
          fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        }}
      >
        <div
          role="alert"
          style={{
            width: 'min(100%, 520px)',
            background: '#11141C',
            border: '1px solid rgba(243, 240, 234, 0.16)',
            borderRadius: '18px',
            padding: '32px',
            boxShadow: '0 28px 64px -32px rgba(0, 0, 0, 0.8)',
            display: 'grid',
            gap: '16px'
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Portfolio view could not load
          </h1>
          <p style={{ margin: 0, color: '#A8B0BF', lineHeight: 1.55, fontSize: '0.96rem' }}>
            A rendering error stopped the page from displaying. Reload to retry, or reset saved
            Studio edits if browser storage data is out of date.
          </p>
          {this.state.message && (
            <p
              style={{
                margin: 0,
                padding: '10px 12px',
                borderRadius: '10px',
                background: '#171C26',
                color: '#E5A93B',
                fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
                fontSize: '0.78rem',
                overflowWrap: 'anywhere'
              }}
            >
              {this.state.message}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '4px' }}>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                minHeight: '44px',
                padding: '0 18px',
                borderRadius: '10px',
                border: 0,
                background: '#C82E33',
                color: '#FFFFFF',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Reload Portfolio
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              style={{
                minHeight: '44px',
                padding: '0 18px',
                borderRadius: '10px',
                border: '1px solid rgba(243, 240, 234, 0.25)',
                background: '#171C26',
                color: '#F3F0EA',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Reset Saved Studio Edits
            </button>
          </div>
        </div>
      </main>
    );
  }
}
