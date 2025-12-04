export type ApplicationStatus = 
  | 'applied' 
  | 'screening' 
  | 'interview' 
  | 'offer' 
  | 'rejected';

export type InterviewRound = {
  id: string;
  type: 'telephonic' | 'video' | 'technical' | 'hr' | 'managerial' | 'other';
  date: string;
  status: 'scheduled' | 'completed' | 'passed' | 'failed';
  notes?: string;
};

export type Application = {
  id: string;
  company: string;
  position: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
  salary?: string;
  source: 'email' | 'manual';
  emailSubject?: string;
  snippet?: string;
  interviewRounds: InterviewRound[];
  notes?: string;
  lastUpdated: string;
};

export const statusConfig: Record<ApplicationStatus, { label: string; color: string; bgColor: string }> = {
  applied: { 
    label: 'Applied', 
    color: 'text-info', 
    bgColor: 'bg-info/10' 
  },
  screening: { 
    label: 'Screening', 
    color: 'text-warning', 
    bgColor: 'bg-warning/10' 
  },
  interview: { 
    label: 'Interviewing', 
    color: 'text-primary', 
    bgColor: 'bg-primary/10' 
  },
  offer: { 
    label: 'Offer', 
    color: 'text-success', 
    bgColor: 'bg-success/10' 
  },
  rejected: { 
    label: 'Rejected', 
    color: 'text-destructive', 
    bgColor: 'bg-destructive/10' 
  },
};
