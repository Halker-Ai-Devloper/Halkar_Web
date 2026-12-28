import {
  BrainCircuit,
  Code2,
  FlaskConical,
  Globe,
  GraduationCap,
  Layers,
  PenTool,
  ShieldCheck,
  Smartphone,
  Workflow,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  BrainCircuit,
  Globe,
  Smartphone,
  PenTool,
  Code2,
  ShieldCheck,
  Layers,
  FlaskConical,
  Workflow,
  GraduationCap,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} />;
}
