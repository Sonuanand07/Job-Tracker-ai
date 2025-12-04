import { MapPin, Calendar, ChevronRight, Mail } from 'lucide-react';
import { Application, statusConfig } from '@/types/application';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface ApplicationCardProps {
  application: Application;
  onClick: () => void;
}

export const ApplicationCard = ({ application, onClick }: ApplicationCardProps) => {
  const status = statusConfig[application.status];
  const completedRounds = application.interviewRounds.filter(r => r.status === 'passed').length;
  const totalRounds = application.interviewRounds.length;

  return (
    <div 
      className="application-card group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-info/20 font-display font-bold text-primary">
          {application.company.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">
            {application.company}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            {application.position}
          </p>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="mt-4 space-y-2">
        {application.location && application.location !== 'From Email' && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{application.location}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>Applied {format(new Date(application.appliedDate), 'MMM d, yyyy')}</span>
        </div>
        {application.source === 'email' && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Mail className="h-3 w-3" />
            <span className="truncate">From Gmail</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className={cn("status-badge", status.bgColor, status.color)}>
          {status.label}
        </span>
        {totalRounds > 0 && (
          <span className="text-xs text-muted-foreground">
            {completedRounds}/{totalRounds} rounds
          </span>
        )}
      </div>

      {application.salary && (
        <div className="mt-3 pt-3 border-t border-border">
          <span className="text-sm font-medium text-success">{application.salary}</span>
        </div>
      )}
    </div>
  );
};
