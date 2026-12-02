import type { ReactNode } from 'react';
interface Props { children: ReactNode; className?: string; delay?: number; }
export default function SectionWrapper({ children, className = '' }: Props) {
  return <div className={className}>{children}</div>;
}