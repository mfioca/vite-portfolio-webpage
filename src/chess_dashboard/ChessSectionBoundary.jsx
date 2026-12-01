import { Component } from 'react';

class ChessSectionBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(
      `Chess dashboard error in ${this.props.sectionName}:`,
      error,
      info.componentStack
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="box-style-standard standard-padding-margin"
          role="alert"
        >
          <h2>{this.props.sectionName}</h2>
          <p>
            This section couldn’t be displayed. The other dashboard
            sections are still available.
          </p>
          <p>
            Try refreshing the page. If the problem continues,
            check the browser console for details.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ChessSectionBoundary;