import React from 'react';
import { FileX, RefreshCcw } from 'lucide-react';
import './ErrorShield.css';

class ErrorShield extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // In a real app, log to an error reporting service
    console.error("Document Failed to Load:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-shield">
          <div className="error-icon-wrapper">
            <FileX size={32} />
          </div>
          <div className="error-title">Document Failed to Load</div>
          <div className="error-instructions">
            We couldn't securely retrieve the requested document. Please follow these steps to ensure safety:
            <ol>
              <li>Verify your carrier access level with the System Admin.</li>
              <li>Check your network connection.</li>
              <li>Try refreshing the document viewer.</li>
            </ol>
            <button 
              className="btn btn-secondary btn-retry"
              onClick={() => this.setState({ hasError: false })}
            >
              <RefreshCcw size={16} /> Retry Document Load
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorShield;
