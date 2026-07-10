interface EmailLayoutProps {
  children: React.ReactNode;
}

export function EmailLayout({
  children,
}: EmailLayoutProps) {
  return (
    <div
      style={{
        background: "#f8fafc",
        padding: "40px 20px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 700,
          margin: "0 auto",
          background: "#ffffff",
          borderRadius: 12,
          overflow: "hidden",
          border: "1px solid #e2e8f0",
        }}
      >
        {children}
      </div>
    </div>
  );
}