export default function DclnLogo({ tone = "purple", variant = "wordmark" }: { tone?: "purple" | "white"; variant?: "wordmark" | "mark" }) {
  return <span className={`dcln-logo dcln-logo--${tone} dcln-logo--${variant}`} role="img" aria-label={variant === "mark" ? "Doxa City Leadership Network mark" : "Doxa City Leadership Network"} />;
}
