import { Container } from "./Container";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
}

export function Section({
  id,
  children,
  className = "",
  containerSize = "xl",
}: SectionProps) {
  return (
    <section id={id} className={`py-24 lg:py-32 ${className}`}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
