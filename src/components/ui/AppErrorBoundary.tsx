import React from "react";

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("Upword AppErrorBoundary caught error:", error, info.componentStack);
  }

  private handleReload = (): void => {
    this.setState({ hasError: false });
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: 24,
          background: "var(--stage, #f4f4f6)",
          color: "var(--ink, #0f172a)",
        }}
      >
        <div
          className="sf"
          style={{
            width: "100%",
            maxWidth: 360,
            padding: 24,
            textAlign: "center",
            display: "grid",
            gap: 12,
          }}
        >
          <strong style={{ fontSize: 18 }}>Tampilan mengalami kendala</strong>
          <p className="mut" style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>
            Terjadi gangguan saat memuat halaman ini. Progres belajarmu tetap tersimpan aman di perangkat.
          </p>
          <button type="button" className="cta" onClick={this.handleReload} style={{ marginTop: 4 }}>
            Muat Ulang Tampilan
          </button>
        </div>
      </div>
    );
  }
}
