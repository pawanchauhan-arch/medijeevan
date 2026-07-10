interface EmailHeaderProps {
  title: string;
  subtitle?: string;
}

export function EmailHeader({
  title,
  subtitle,
}: EmailHeaderProps) {
  return (
    <div
      style={{
        background: "#0f766e",
        color: "#ffffff",
        padding: "32px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: 28,
        }}
      >
        MediJeevan
      </h1>

      <p
        style={{
          marginTop: 8,
          opacity: 0.9,
        }}
      >
        International Patient Services
      </p>

      <h2
        style={{
          marginTop: 24,
          marginBottom: 0,
          fontSize: 22,
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          style={{
            marginTop: 10,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}