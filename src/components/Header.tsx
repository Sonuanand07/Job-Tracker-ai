import { Mail, Plus, Settings, LogOut, RefreshCw, User } from 'lucide-react';
import { Button } from './ui/button';
import { UserInfo } from '@/lib/googleAuth';

interface HeaderProps {
  onAddApplication: () => void;
  onConnectGmail: () => void;
  onDisconnect: () => void;
  onRefresh: () => void;
  isConnected: boolean;
  isLoading: boolean;
  user: UserInfo | null;
}

export const Header = ({ 
  onAddApplication, 
  onConnectGmail, 
  onDisconnect,
  onRefresh,
  isConnected,
  isLoading,
  user 
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-info">
            <Mail className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
              JobTracker
            </h1>
            <p className="text-xs text-muted-foreground">
              Track your applications
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isConnected ? (
            <>
              {user && (
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-sm">
                  {user.picture ? (
                    <img src={user.picture} alt={user.name} className="h-5 w-5 rounded-full" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                  <span className="text-muted-foreground">{user.email}</span>
                </div>
              )}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onRefresh}
                disabled={isLoading}
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Syncing...' : 'Sync'}
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onDisconnect}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Disconnect
              </Button>
            </>
          ) : (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onConnectGmail}
              className="hidden sm:flex"
            >
              <Mail className="mr-2 h-4 w-4" />
              Connect Gmail
            </Button>
          )}
          <Button 
            variant="gradient" 
            size="sm" 
            onClick={onAddApplication}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Application
          </Button>
        </div>
      </div>
    </header>
  );
};
