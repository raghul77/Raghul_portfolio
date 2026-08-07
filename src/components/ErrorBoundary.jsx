import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 border border-red-500/20 bg-red-950/20 text-red-400 rounded-sm font-mono text-xs my-4 select-text">
          <p className="font-bold">[ERROR_BOUNDARY // MODULE_FAILURE]</p>
          <p className="text-[10px] opacity-75 mt-1">{this.state.error?.message || "Unknown error"}</p>
        </div>
      )
    }

    return this.props.children
  }
}
