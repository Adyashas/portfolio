import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black/90 text-white p-8 overflow-auto">
          <div className="max-w-4xl w-full bg-red-900/20 border border-red-500 p-6 rounded-lg">
            <h1 className="text-2xl font-bold text-red-500 mb-4">Something went wrong in the animation layer.</h1>
            <h2 className="text-xl text-white mb-2">{this.state.error && this.state.error.toString()}</h2>
            <pre className="text-sm text-red-200 whitespace-pre-wrap font-mono p-4 bg-black/50 rounded overflow-x-auto">
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
