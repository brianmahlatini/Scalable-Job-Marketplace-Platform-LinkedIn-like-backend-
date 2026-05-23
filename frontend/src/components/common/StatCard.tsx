import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone: 'green' | 'blue' | 'amber';
}

export function StatCard({ label, value, icon: Icon, tone }: StatCardProps) {
  return (
    <section className={`stat-card ${tone}`}>
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
    </section>
  );
}

