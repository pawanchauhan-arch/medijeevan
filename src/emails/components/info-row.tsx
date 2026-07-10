interface InfoRowProps {
  label: string;
  value?: React.ReactNode;
}

export function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 0",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <strong>{label}</strong>

      <span>{value || "-"}</span>
    </div>
  );
}