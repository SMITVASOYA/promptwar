import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RotateCcw, Trash2 } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Cooking Planner:', error, errorInfo);
  }

  private handleResetApp = () => {
    try {
      localStorage.clear();
      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-white rounded-3xl border border-rose-100 p-8 shadow-xl space-y-6 text-center animate-fade-in" id="error-boundary-ui">
            <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto text-rose-500">
              <AlertOctagon className="w-10 h-10" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">Something went wrong</h1>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                The Cooking Planner encountered a rendering exception. This might be caused by incompatible or corrupted local storage data.
              </p>
            </div>

            {this.state.error && (
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-left">
                <p className="text-[10px] font-mono font-semibold text-rose-600 truncate">
                  Error: {this.state.error.message}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={this.handleReload}
                className="flex-1 py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                id="error_reload_btn"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reload Application
              </button>
              <button
                onClick={this.handleResetApp}
                className="flex-1 py-3 px-4 bg-white border border-rose-100 hover:bg-rose-50 text-rose-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                id="error_clear_btn"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Local Data
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
