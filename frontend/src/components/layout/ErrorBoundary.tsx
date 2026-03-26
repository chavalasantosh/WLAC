import { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center anim-fade-up">
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 max-w-lg">
            <span className="text-4xl">🐛</span>
            <h2 className="mt-4 text-xl font-bold text-red-400">Application Error</h2>
            <p className="mt-2 text-sm text-zinc-400">
              A critical error occurred while rendering this component. The team has been notified.
            </p>
            {this.state.error && (
              <pre className="mt-4 overflow-auto rounded-xl bg-zinc-950 p-4 text-left font-mono text-xs text-red-300">
                {this.state.error.message}
              </pre>
            )}
            <div className="mt-6">
              <button
                onClick={() => this.setState({ hasError: false })}
                className="btn-primary"
              >
                Try Again
              </button>
              <Link to="/" className="btn-secondary ml-3" onClick={() => this.setState({ hasError: false })}>
                Go Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
