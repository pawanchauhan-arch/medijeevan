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
        padding: "28px 36px",
      }}
    >
      <h2
        style={{
          margin: "0 0 22px",
          fontSize: "22px",
          color: "#0f766e",
        }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}