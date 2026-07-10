interface EmailSectionProps {
  title: string;
  children: React.ReactNode;
}

export function EmailSection({
  title,
  children,
}: EmailSectionProps) {
  return (
    <div
      style={{
        padding: "28px 32px",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          marginBottom: 20,
          color: "#0f766e",
        }}
      >
        {title}
      </h3>

      {children}
    </div>
  );
}