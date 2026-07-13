interface InfoRowProps {
  label: string;
  value: React.ReactNode;
}

export function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <table
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      style={{
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <tbody>
        <tr>
          <td
            style={{
              width: "180px",
              padding: "14px 0",
              fontWeight: 600,
              color: "#0f172a",
              verticalAlign: "top",
            }}
          >
            {label}
          </td>

          <td
            style={{
              padding: "14px 0",
              color: "#475569",
              lineHeight: 1.6,
            }}
          >
            {value}
          </td>
        </tr>
      </tbody>
    </table>
  );
}