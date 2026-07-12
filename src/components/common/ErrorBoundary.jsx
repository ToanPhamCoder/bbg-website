import { Component } from 'react';
import { Container, Button } from '@/components/ui';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Placeholder for future error reporting service
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Container className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
          <h1 className="font-display text-headline">Something went wrong</h1>
          <p className="text-body text-ink-muted max-w-md">
            An unexpected error occurred. You can try again or return home.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button onClick={this.handleReset}>Try again</Button>
            <Button variant="outline" to="/">
              Go home
            </Button>
          </div>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
