import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

const STORAGE_KEY = 'izzul_fata_portfolio_2026_v11';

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
          backgroundColor: '#F7F8FA',
          backgroundImage: 'radial-gradient(#D4D8DF 1.6px, transparent 1.6px)',
          backgroundSize: '32px 32px',
          color: '#212A2F',
          fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        }}
      >
        <div
          role="alert"
          style={{
            width: 'min(100%, 520px)',
            background: '#FFFFFF',
            borderRadius: '24px',
            padding: '32px',
            boxShadow: '0 22px 54px -22px rgba(33, 42, 47, 0.16), 0 3px 12px rgba(33, 42, 47, 0.05)',
            display: 'grid',
            gap: '16px'
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Portfolio view could not load
          </h1>
          <p style={{ margin: 0, color: '#4A5562', lineHeight: 1.55, fontSize: '0.96rem' }}>
            A rendering error stopped the page from displaying. Reload to retry, or reset saved
            Studio edits if browser storage data is out of date.
          </p>
          {this.state.message && (
            <p
              style={{
                margin: 0,
                padding: '10px 12px',
                borderRadius: '10px',
                background: '#F4F4F6',
                color: '#212A2F',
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
                borderRadius: '11px',
                border: 0,
                background: '#544DDA',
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
                borderRadius: '11px',
                border: '1px solid #C2C8D1',
                background: '#FFFFFF',
                color: '#212A2F',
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
