import { X, Mail, Shield, RefreshCw, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';

interface ConnectGmailModalProps {
  onClose: () => void;
  onConnect: () => void;
}

export const ConnectGmailModal = ({ onClose, onConnect }: ConnectGmailModalProps) => {
  const features = [
    { icon: Mail, text: 'Auto-sync job application emails' },
    { icon: RefreshCw, text: 'Real-time status updates' },
    { icon: Shield, text: 'Secure OAuth 2.0 connection' },
    { icon: CheckCircle, text: 'Track interview confirmations' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-display text-xl font-bold text-foreground">Connect Gmail</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-info shadow-lg">
                <Mail className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
              Sync Your Job Applications
            </h3>
            <p className="text-sm text-muted-foreground">
              Connect your Gmail account to automatically track job applications and interview updates.
            </p>
          </div>

          <div className="space-y-3">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Button 
              variant="gradient" 
              className="w-full" 
              size="lg"
              onClick={() => {
                onConnect();
                onClose();
              }}
            >
              <Mail className="mr-2 h-5 w-5" />
              Connect with Google
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              We only read job-related emails. Your data is encrypted and secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
