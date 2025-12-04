import { X, MapPin, Calendar, Mail, DollarSign, Phone, Video, Users, Briefcase, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Application, statusConfig, InterviewRound } from '@/types/application';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface ApplicationDetailsProps {
  application: Application;
  onClose: () => void;
}

const interviewTypeIcons: Record<InterviewRound['type'], typeof Phone> = {
  telephonic: Phone,
  video: Video,
  technical: Briefcase,
  hr: Users,
  managerial: Users,
  other: Briefcase,
};

const interviewTypeLabels: Record<InterviewRound['type'], string> = {
  telephonic: 'Phone Screening',
  video: 'Video Interview',
  technical: 'Technical Round',
  hr: 'HR Round',
  managerial: 'Managerial Round',
  other: 'Other Round',
};

const roundStatusConfig = {
  scheduled: { icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
  completed: { icon: CheckCircle2, color: 'text-info', bg: 'bg-info/10' },
  passed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10' },
  failed: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
};

export const ApplicationDetails = ({ application, onClose }: ApplicationDetailsProps) => {
  const status = statusConfig[application.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-auto bg-card border border-border rounded-2xl shadow-2xl animate-scale-in">
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-border bg-card">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-info font-display text-xl font-bold text-primary-foreground">
              {application.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">{application.company}</h2>
              <p className="text-muted-foreground">{application.position}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center gap-4">
            <span className={cn("status-badge text-sm px-4 py-2", status.bgColor, status.color)}>
              {status.label}
            </span>
            {application.source === 'email' && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Mail className="h-3 w-3" />
                Synced from Gmail
              </span>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            {application.location && application.location !== 'From Email' && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">{application.location}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Applied On</p>
                <p className="font-medium text-foreground">{format(new Date(application.appliedDate), 'MMM d, yyyy')}</p>
              </div>
            </div>
            {application.salary && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 col-span-2">
                <DollarSign className="h-5 w-5 text-success" />
                <div>
                  <p className="text-xs text-muted-foreground">Expected Salary</p>
                  <p className="font-medium text-success">{application.salary}</p>
                </div>
              </div>
            )}
          </div>

          {/* Email Subject */}
          {application.emailSubject && (
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Email Subject</p>
              <p className="text-sm text-foreground">{application.emailSubject}</p>
            </div>
          )}

          {/* Email Snippet */}
          {application.snippet && (
            <div className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Email Preview</p>
              <p className="text-sm text-muted-foreground">{application.snippet}</p>
            </div>
          )}

          {/* Interview Timeline */}
          {application.interviewRounds.length > 0 && (
            <div>
              <h3 className="font-display font-semibold mb-4 text-foreground">Interview Progress</h3>
              <div className="space-y-3">
                {application.interviewRounds.map((round, index) => {
                  const Icon = interviewTypeIcons[round.type];
                  const statusConf = roundStatusConfig[round.status];
                  const StatusIcon = statusConf.icon;
                  
                  return (
                    <div 
                      key={round.id}
                      className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border border-border"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{interviewTypeLabels[round.type]}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(round.date), 'MMM d, yyyy')}
                        </p>
                        {round.notes && (
                          <p className="text-xs text-muted-foreground mt-1">{round.notes}</p>
                        )}
                      </div>
                      <div className={cn("flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium", statusConf.bg, statusConf.color)}>
                        <StatusIcon className="h-3 w-3" />
                        {round.status.charAt(0).toUpperCase() + round.status.slice(1)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes */}
          {application.notes && (
            <div>
              <h3 className="font-display font-semibold mb-2 text-foreground">Notes</h3>
              <p className="text-muted-foreground p-4 rounded-xl bg-muted/30 border border-border">
                {application.notes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
