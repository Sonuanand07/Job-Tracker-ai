import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trend?: string;
  color: 'primary' | 'success' | 'warning' | 'destructive' | 'info';
  delay?: number;
}

const colorMap = {
  primary: 'border-l-primary',
  success: 'border-l-success',
  warning: 'border-l-warning',
  destructive: 'border-l-destructive',
  info: 'border-l-info',
};

const iconColorMap = {
  primary: 'text-primary bg-primary/10',
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
  destructive: 'text-destructive bg-destructive/10',
  info: 'text-info bg-info/10',
};

export const StatsCard = ({ title, value, icon: Icon, trend, color, delay = 0 }: StatsCardProps) => {
  return (
    <div 
      className={cn(
        "stat-card border-l-4 opacity-0 animate-slide-up",
        colorMap[color]
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground">{value}</p>
          {trend && (
            <p className="mt-1 text-xs text-muted-foreground">{trend}</p>
          )}
        </div>
        <div className={cn("rounded-xl p-3", iconColorMap[color])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};
