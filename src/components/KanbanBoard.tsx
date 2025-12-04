import { Application, ApplicationStatus, statusConfig } from '@/types/application';
import { ApplicationCard } from './ApplicationCard';
import { cn } from '@/lib/utils';

interface KanbanBoardProps {
  applications: Application[];
  onSelectApplication: (app: Application) => void;
}

const columns: ApplicationStatus[] = ['applied', 'screening', 'interview', 'offer', 'rejected'];

export const KanbanBoard = ({ applications, onSelectApplication }: KanbanBoardProps) => {
  const getApplicationsByStatus = (status: ApplicationStatus) => {
    return applications.filter(app => app.status === status);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {columns.map((status, index) => {
        const config = statusConfig[status];
        const columnApps = getApplicationsByStatus(status);
        
        return (
          <div 
            key={status}
            className="kanban-column opacity-0 animate-slide-up"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  status === 'applied' && "bg-info",
                  status === 'screening' && "bg-warning",
                  status === 'interview' && "bg-primary",
                  status === 'offer' && "bg-success",
                  status === 'rejected' && "bg-destructive",
                )} />
                <h3 className="font-semibold text-sm text-foreground">{config.label}</h3>
              </div>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full font-medium">
                {columnApps.length}
              </span>
            </div>
            
            <div className="space-y-3">
              {columnApps.map((app) => (
                <ApplicationCard 
                  key={app.id} 
                  application={app}
                  onClick={() => onSelectApplication(app)}
                />
              ))}
              
              {columnApps.length === 0 && (
                <div className="flex items-center justify-center h-32 border-2 border-dashed border-border rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground">No applications</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
