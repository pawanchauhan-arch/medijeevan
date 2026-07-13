interface EmailLayoutProps {
  children: React.ReactNode;
}

export function EmailLayout({ children }: EmailLayoutProps) {
  return (
    <div
      style={{
        background: "#f8fafc",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          overflow: "hidden",
          boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
