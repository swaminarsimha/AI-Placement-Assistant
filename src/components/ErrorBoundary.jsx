import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught runtime error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
    } catch (e) {
      console.error(e);
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0b0e14] text-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Something went wrong while rendering Placement AI</h1>
          <p className="text-sm text-slate-400 max-w-md mb-4">
            A temporary display error occurred. Click below to clear local cached state and reload the application cleanly.
          </p>

          {/* Render error details for exact debugging */}
          {this.state.error && (
            <div className="max-w-2xl w-full bg-[#131822] border border-red-500/30 rounded-lg p-4 mb-6 text-left overflow-auto max-h-60 text-xs font-mono text-red-300">
              <p className="font-bold text-red-400 mb-1">{this.state.error.toString()}</p>
              <pre className="text-[10px] text-slate-400 whitespace-pre-wrap">{this.state.error.stack}</pre>
            </div>
          )}

          <button
            onClick={this.handleReset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-black" />
            <span>Reset App & Reload</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
