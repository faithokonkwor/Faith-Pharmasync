import React from 'react';
import { Alert } from '@mui/material';
export default class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? <Alert severity="error">Something went wrong. Please refresh.</Alert> : this.props.children; }
}
