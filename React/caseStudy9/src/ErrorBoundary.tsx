import React from 'react';
import type { ErrorInfo } from 'react';

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends React.Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error loading component:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong while loading this feature.</div>;
    }
    return this.props.children;
  }
}
