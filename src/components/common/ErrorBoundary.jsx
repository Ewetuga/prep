import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('PrepUp ErrorBoundary:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-soft p-6">
        <div className="max-w-md rounded-xl border border-line bg-white p-8 text-center shadow-card">
          <h3>Something went wrong</h3>
          <p className="mt-2 text-ink-muted">An unexpected error occurred. Please reload the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-brand px-5 font-semibold text-white hover:bg-brand-dark"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }
}
