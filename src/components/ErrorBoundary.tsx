import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F7F5] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE0DC] p-8 rounded-lg">
            <p className="text-xs font-semibold text-[#0E3B2E] mb-2">
              Service Notice
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#141917] mb-3">
              Unable to complete request
            </h1>
            <p className="text-sm text-[#4A5450] leading-relaxed mb-6">
              Please reload the page or try submitting your booking inquiry again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold bg-[#0E3B2E] text-white rounded-md hover:bg-[#0A2B21] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
